import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Download, Trash2, Eye } from "lucide-react"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { toast } from "sonner"
import { useInvoices } from "@/context/InvoiceContext"
import type { ParsedInvoice } from "@/types/api"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────

interface TableRow {
  id: string
  invoice: string
  status: "Paid" | "Pending" | "Unpaid"
  total: string
  totalRaw: number
  date: string
  vendor: string
  source: "real" | "demo"
  raw?: ParsedInvoice
}

// ──────────────────────────────────────────────
// Demo fallback data
// ──────────────────────────────────────────────

const DEMO_ROWS: TableRow[] = [
  { id: "d1", invoice: "INV001", status: "Paid",    total: "$250.00", totalRaw: 250,  date: "2023-12-19", vendor: "Google Cloud", source: "demo" },
  { id: "d2", invoice: "INV002", status: "Pending", total: "$150.00", totalRaw: 150,  date: "2023-12-18", vendor: "Uber",         source: "demo" },
  { id: "d3", invoice: "INV003", status: "Unpaid",  total: "$350.00", totalRaw: 350,  date: "2023-12-17", vendor: "WeWork",       source: "demo" },
  { id: "d4", invoice: "INV004", status: "Paid",    total: "$450.00", totalRaw: 450,  date: "2023-12-16", vendor: "Slack",        source: "demo" },
  { id: "d5", invoice: "INV005", status: "Paid",    total: "$550.00", totalRaw: 550,  date: "2023-12-15", vendor: "AWS",          source: "demo" },
  { id: "d6", invoice: "INV006", status: "Pending", total: "$200.00", totalRaw: 200,  date: "2023-12-14", vendor: "GitHub",       source: "demo" },
  { id: "d7", invoice: "INV007", status: "Paid",    total: "$300.00", totalRaw: 300,  date: "2023-12-13", vendor: "Vercel",       source: "demo" },
]

function downloadJSON(data: object, filename: string) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
  const url  = URL.createObjectURL(blob)
  const a    = document.createElement("a")
  a.href     = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

// ──────────────────────────────────────────────
// Component
// ──────────────────────────────────────────────

export function RecentInvoices() {
  const { filteredInvoices, removeInvoice, formatAmount } = useInvoices()
  const [filter, setFilter]   = useState("")
  const [viewInv, setViewInv] = useState<ParsedInvoice | null>(null)

  // Convert real invoices to table rows
  const realRows: TableRow[] = filteredInvoices.map((inv, idx) => ({
    id:       inv.id,
    invoice:  inv.data.invoiceNumber ?? `INV-${String(idx + 1).padStart(3, "0")}`,
    status:   "Paid" as const,
    total:    formatAmount(inv.data.invoiceTotal ?? 0, inv.data.currency),
    totalRaw: inv.data.invoiceTotal ?? 0,
    date:     inv.data.invoiceDate ?? inv.parsedAt.slice(0, 10),
    vendor:   inv.data.vendorName ?? "Unknown",
    source:   "real" as const,
    raw:      inv,
  }))

  const rows = realRows.length > 0 ? realRows : DEMO_ROWS

  const filtered = rows.filter(row =>
    row.vendor.toLowerCase().includes(filter.toLowerCase()) ||
    row.invoice.toLowerCase().includes(filter.toLowerCase())
  )

  const handleDownload = (row: TableRow) => {
    if (row.raw) {
      downloadJSON(row.raw, `invoice-${row.id}.json`)
      toast.success(`Downloaded ${row.invoice}`)
    } else {
      toast.info("Demo data — upload a real invoice to download")
    }
  }

  const statusVariant = (s: string) =>
    s === "Paid" ? "secondary" : s === "Pending" ? "outline" : "destructive"

  return (
    <>
      {/* Detail Modal */}
      <AnimatePresence>
        {viewInv && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-background rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg">{viewInv.data.vendorName ?? "Invoice Details"}</h3>
                <Button variant="ghost" size="icon" onClick={() => setViewInv(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  ["Invoice #",    viewInv.data.invoiceNumber],
                  ["Date",         viewInv.data.invoiceDate],
                  ["Customer",     viewInv.data.customerName],
                  ["Total",        viewInv.data.invoiceTotal != null ? formatAmount(viewInv.data.invoiceTotal, viewInv.data.currency) : undefined],
                  ["Tax",          viewInv.data.totalTax     != null ? formatAmount(viewInv.data.totalTax,     viewInv.data.currency) : undefined],
                  ["Vendor Addr.", viewInv.data.vendorAddress],
                  ["Billing To",   viewInv.data.billingRecipientName],
                ].map(([label, val]) =>
                  val ? (
                    <div key={label as string} className="flex justify-between gap-4">
                      <span className="text-muted-foreground">{label}</span>
                      <span className="font-medium text-right">{val}</span>
                    </div>
                  ) : null
                )}
                {viewInv.data.items?.length > 0 && (
                  <div className="pt-3">
                    <p className="font-medium text-muted-foreground mb-2">Line Items</p>
                    {viewInv.data.items.map((item, i) => (
                      <div key={i} className="flex justify-between bg-muted/30 rounded px-3 py-2 mb-1 text-sm">
                        <span>{item.itemDescription ?? `Item ${i + 1}`}</span>
                        <span className="font-medium">
                          {(item.lineTotal ?? item.unitPrice) != null
                            ? formatAmount(item.lineTotal ?? item.unitPrice!, viewInv.data.currency)
                            : "—"}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex gap-3 mt-5">
                <Button className="flex-1 rounded-full gap-2 text-sm" onClick={() => downloadJSON(viewInv, `invoice-${viewInv.id}.json`)}>
                  <Download className="h-3.5 w-3.5" /> Export JSON
                </Button>
                <Button variant="outline" className="flex-1 rounded-full text-sm" onClick={() => setViewInv(null)}>Close</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Card className="col-span-12">
        <CardHeader className="px-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle>Recent Invoices</CardTitle>
              <CardDescription>
                {realRows.length > 0
                  ? `${realRows.length} invoice${realRows.length !== 1 ? "s" : ""} uploaded`
                  : "Demo data — upload invoices to see real entries"}
              </CardDescription>
            </div>
            <Input
              placeholder="Filter by vendor or #..."
              className="max-w-xs"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead className="hidden sm:table-cell">Status</TableHead>
                <TableHead className="hidden md:table-cell">Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                    No invoices match your filter.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="font-medium">{row.invoice}</TableCell>
                    <TableCell className="max-w-[120px] truncate">{row.vendor}</TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <Badge variant={statusVariant(row.status) as any}>{row.status}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{row.date}</TableCell>
                    <TableCell className="text-right font-medium">{row.total}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem
                            onClick={() => row.raw && setViewInv(row.raw)}
                            disabled={!row.raw}
                          >
                            <Eye className="mr-2 h-4 w-4" /> View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDownload(row)}>
                            <Download className="mr-2 h-4 w-4" /> Export JSON
                          </DropdownMenuItem>
                          {row.source === "real" && (
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => removeInvoice(row.id)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  )
}
