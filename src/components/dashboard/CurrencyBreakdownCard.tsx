import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useInvoices, SUPPORTED_CURRENCIES, convertToDisplay } from "@/context/InvoiceContext"

export function CurrencyBreakdownCard() {
  const { invoices, detectedCurrencies, displayCurrency, formatAmount } = useInvoices()

  if (invoices.length === 0) return null

  // Build per-source-currency totals
  const breakdown = detectedCurrencies.map(code => {
    const items = invoices.filter(i => (i.data.currency ?? "USD") === code)
    const total = items.reduce((s, i) => s + (i.data.invoiceTotal ?? 0), 0)
    const converted = convertToDisplay(total, code, displayCurrency)
    const sym = SUPPORTED_CURRENCIES.find(c => c.code === code)?.symbol ?? code
    const isNative = code === displayCurrency
    return { code, total, converted, sym, count: items.length, isNative }
  })

  // Also collect invoices without detected currency (treated as display currency)
  const unknownInvoices = invoices.filter(i => !i.data.currency)
  if (unknownInvoices.length > 0) {
    const total = unknownInvoices.reduce((s, i) => s + (i.data.invoiceTotal ?? 0), 0)
    breakdown.push({
      code: "?",
      total,
      converted: total,
      sym: "?",
      count: unknownInvoices.length,
      isNative: true,
    })
  }

  if (breakdown.length === 0) return null

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Currency Breakdown</CardTitle>
        <CardDescription>
          Per-currency totals across all invoices
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {breakdown.map(row => (
          <div key={row.code} className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 min-w-0">
              <Badge variant="outline" className="font-mono text-xs shrink-0">
                {row.code}
              </Badge>
              <span className="text-xs text-muted-foreground truncate">
                {row.count} invoice{row.count !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="text-right shrink-0">
              <div className="text-sm font-semibold">
                {row.sym !== "?" ? `${row.sym}${row.total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "—"}
              </div>
              {!row.isNative && (
                <div className="text-xs text-muted-foreground">
                  {formatAmount(row.total, row.code)} in {displayCurrency}
                </div>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
