import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { FileText, Download, Share2, BarChart2 } from "lucide-react"
import { toast } from "sonner"
import { useInvoices, computeKPIs, computeTopVendors } from "@/context/InvoiceContext"

// ──────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────

function downloadBlob(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime })
  const url  = URL.createObjectURL(blob)
  const a    = document.createElement("a")
  a.href     = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function generateCSV(invoices: ReturnType<typeof useInvoices>["invoices"]) {
  const header = "ID,Vendor,Invoice #,Date,Total,Tax,Currency,Customer"
  const rows   = invoices.map(inv =>
    [
      inv.id,
      `"${inv.data.vendorName ?? ""}"`,
      inv.data.invoiceNumber ?? "",
      inv.data.invoiceDate   ?? "",
      inv.data.invoiceTotal  ?? "",
      inv.data.totalTax      ?? "",
      inv.data.currency      ?? "",
      `"${inv.data.customerName ?? ""}"`,
    ].join(",")
  )
  return [header, ...rows].join("\n")
}

// ──────────────────────────────────────────────
// Component
// ──────────────────────────────────────────────

export function ReportsView() {
  const { invoices } = useInvoices()

  const kpis       = computeKPIs(invoices)
  const topVendors = computeTopVendors(invoices)
  const today      = new Date().toISOString().slice(0, 10)

  const reports = [
    {
      id: "REP-001",
      name: "Full Invoice Export (JSON)",
      date: today,
      type: "JSON",
      size: `${(JSON.stringify(invoices).length / 1024).toFixed(1)} KB`,
      action: () => {
        downloadBlob(JSON.stringify(invoices, null, 2), `all-invoices-${today}.json`, "application/json")
        toast.success("Downloaded full invoice export")
      },
    },
    {
      id: "REP-002",
      name: "Invoice Spreadsheet (CSV)",
      date: today,
      type: "CSV",
      size: `${(generateCSV(invoices).length / 1024).toFixed(1)} KB`,
      action: () => {
        downloadBlob(generateCSV(invoices), `invoices-${today}.csv`, "text/csv")
        toast.success("Downloaded CSV export")
      },
    },
    {
      id: "REP-003",
      name: "KPI Summary (JSON)",
      date: today,
      type: "JSON",
      size: "< 1 KB",
      action: () => {
        downloadBlob(
          JSON.stringify({ generatedAt: today, ...kpis }, null, 2),
          `kpi-summary-${today}.json`,
          "application/json"
        )
        toast.success("Downloaded KPI summary")
      },
    },
    {
      id: "REP-004",
      name: "Vendor Spend Analysis (JSON)",
      date: today,
      type: "JSON",
      size: "< 1 KB",
      action: () => {
        downloadBlob(
          JSON.stringify({ generatedAt: today, vendors: topVendors }, null, 2),
          `vendor-analysis-${today}.json`,
          "application/json"
        )
        toast.success("Downloaded vendor analysis")
      },
    },
  ]

  const handleShare = (name: string) => {
    const text = `ViewVoice Report: ${name}`
    if (navigator.share) {
      navigator.share({ title: "ViewVoice Report", text }).catch(() => {})
    } else {
      navigator.clipboard.writeText(text).then(() =>
        toast.success("Report name copied to clipboard")
      )
    }
  }

  return (
    <div className="space-y-4">
      {/* Summary banner */}
      {invoices.length === 0 && (
        <Card className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
          <CardContent className="flex items-center gap-3 p-4">
            <BarChart2 className="h-5 w-5 text-amber-500 flex-shrink-0" />
            <p className="text-sm text-amber-700 dark:text-amber-400">
              No invoices uploaded yet. Reports will be generated from your real data once you upload invoices.
            </p>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Generated Reports</CardTitle>
          <CardDescription>
            {invoices.length > 0
              ? `Reports generated from ${invoices.length} invoice${invoices.length !== 1 ? "s" : ""}`
              : "Access and download financial reports"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Report Name</TableHead>
                <TableHead className="hidden sm:table-cell">Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead className="hidden md:table-cell">Size</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="font-medium">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="truncate max-w-[200px]">{report.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">{report.date}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{report.type}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">{report.size}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Download"
                        onClick={report.action}
                        disabled={invoices.length === 0}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Share"
                        onClick={() => handleShare(report.name)}
                      >
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
