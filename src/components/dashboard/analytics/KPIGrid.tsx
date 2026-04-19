import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, CreditCard, Activity, TrendingUp } from "lucide-react"
import { useInvoiceData } from "@/context/InvoiceContext"
import { Skeleton } from "@/components/ui/skeleton"

export function KPIGrid() {
  const { displayKpis: kpis, hasRealData, isSyncing, formatAmount } = useInvoiceData()

  if (isSyncing) {
    return (
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="pb-2"><Skeleton className="h-4 w-24" /></CardHeader>
            <CardContent><Skeleton className="h-8 w-32" /></CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Spend</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatAmount(kpis.totalSpend)}</div>
          <p className="text-xs text-muted-foreground">
            {hasRealData ? `Across ${kpis.count} invoice${kpis.count !== 1 ? "s" : ""}` : "+20.1% from last month"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Tax Paid</CardTitle>
          <Activity className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatAmount(kpis.totalTax)}</div>
          <p className="text-xs text-muted-foreground">
            {hasRealData
              ? `${kpis.totalSpend > 0 ? ((kpis.totalTax / kpis.totalSpend) * 100).toFixed(1) : 0}% effective rate`
              : "+180.1% from last month"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Invoices</CardTitle>
          <CreditCard className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {hasRealData ? kpis.count : "+12,234"}
          </div>
          <p className="text-xs text-muted-foreground">
            {hasRealData ? "Total parsed invoices" : "+19% from last month"}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg. Value</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatAmount(kpis.avgValue)}</div>
          <p className="text-xs text-muted-foreground">
            {hasRealData ? "Per invoice" : "+201 since last hour"}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
