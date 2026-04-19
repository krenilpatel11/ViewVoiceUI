import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Clock, XCircle, FileText } from "lucide-react"
import { useInvoiceData } from "@/context/InvoiceContext"
import { useMemo } from "react"

export function InvoiceStatusWidget() {
  const { filteredInvoices, hasRealData } = useInvoiceData()

  const counts = useMemo(() => {
    if (!hasRealData) {
      return { paid: 87, pending: 32, failed: 5, total: 124 }
    }
    // Without real status fields we treat all as "Paid" (parsed = done)
    return {
      paid:    filteredInvoices.length,
      pending: 0,
      failed:  0,
      total:   filteredInvoices.length,
    }
  }, [filteredInvoices, hasRealData])

  const statuses = [
    { label: "Paid",    count: counts.paid,    icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/20", bar: "bg-emerald-500" },
    { label: "Pending", count: counts.pending,  icon: Clock,        color: "text-amber-600",   bg: "bg-amber-50 dark:bg-amber-900/20",     bar: "bg-amber-400"  },
    { label: "Issues",  count: counts.failed,   icon: XCircle,      color: "text-red-600",     bg: "bg-red-50 dark:bg-red-900/20",         bar: "bg-red-500"    },
  ]

  return (
    <Card className="col-span-3 border-border shadow-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-semibold">Invoice Status</CardTitle>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <FileText className="h-3.5 w-3.5" />
            {counts.total} total
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {statuses.map((s) => {
          const pct = counts.total > 0 ? Math.round((s.count / counts.total) * 100) : 0
          return (
            <div key={s.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className={`h-7 w-7 rounded-lg ${s.bg} flex items-center justify-center`}>
                    <s.icon className={`h-3.5 w-3.5 ${s.color}`} />
                  </div>
                  <span className="font-medium text-foreground">{s.label}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">{s.count}</span>
                  <span>({pct}%)</span>
                </div>
              </div>
              <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                <div
                  className={`h-full rounded-full ${s.bar} transition-all duration-700`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
