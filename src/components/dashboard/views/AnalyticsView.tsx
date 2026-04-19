import { CategoryPieChart } from "@/components/dashboard/analytics/CategoryPieChart"
import { DailyTrendChart } from "@/components/dashboard/analytics/DailyTrendChart"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"
import { useInvoices } from "@/context/InvoiceContext"
import { toast } from "sonner"

export function AnalyticsView() {
  const { filteredInvoices } = useInvoices()

  const handleExport = () => {
    if (filteredInvoices.length === 0) {
      toast.info("No invoices to export. Upload some invoices first.")
      return
    }
    const blob = new Blob(
      [JSON.stringify(filteredInvoices, null, 2)],
      { type: "application/json" }
    )
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement("a")
    a.href     = url
    a.download = `viewvoice-export-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    toast.success(`Exported ${filteredInvoices.length} invoice${filteredInvoices.length !== 1 ? "s" : ""}`)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">Detailed Analysis</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleExport} className="gap-2">
            <Download className="h-4 w-4" />
            Export Data
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-12">
        <DailyTrendChart />
        <div className="col-span-12 md:col-span-4">
          <CategoryPieChart />
        </div>
      </div>
    </div>
  )
}
