import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Receipt } from "lucide-react"
import { useInvoices, formatCurrency } from "@/context/InvoiceContext"
import type { InvoiceItem } from "@/types/api"

export function InvoiceCard() {
  const { invoices } = useInvoices()
  const latest = invoices[0]

  if (!latest) return (
    <Card className="col-span-12 md:col-span-6 lg:col-span-4 bg-background shadow-sm border p-2">
      <CardContent className="p-6 text-muted-foreground text-sm">
        No invoices yet — upload one to see it here.
      </CardContent>
    </Card>
  )

  const data = latest.data

  return (
    <Card className="col-span-12 md:col-span-6 lg:col-span-4 bg-background shadow-sm border p-2">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-full">
            <Receipt className="h-4 w-4 text-orange-600" />
          </div>
          <CardTitle className="text-sm font-medium">Latest Invoice</CardTitle>
        </div>
        <span className="text-xs font-mono bg-muted px-2 py-1 rounded text-muted-foreground">
          {data.invoiceDate ?? "—"}
        </span>
      </CardHeader>

      <CardContent className="pt-4">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-xs text-muted-foreground">{data.vendorName ?? "Unknown Vendor"}</p>
            <p className="text-xl font-bold">
              {data.invoiceTotal != null ? formatCurrency(data.invoiceTotal, data.currency) : "—"}
            </p>
          </div>
          <span className="text-xs bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded-full font-medium">
            Parsed
          </span>
        </div>

        <div className="space-y-3 bg-muted/30 p-3 rounded-xl">
          {(data.items ?? []).slice(0, 2).map((item: InvoiceItem, i: number) => (
            <div key={i} className="flex justify-between items-start text-xs">
              <span className="line-clamp-1 w-2/3 text-muted-foreground" title={item.itemDescription}>
                {item.itemDescription ?? `Item ${i + 1}`}
              </span>
              <span className="font-semibold">
                {item.unitPrice != null ? formatCurrency(item.unitPrice, data.currency) : "—"}
              </span>
            </div>
          ))}
          {(data.items?.length ?? 0) > 2 && (
            <p className="text-[10px] text-muted-foreground text-center">
              + {data.items!.length - 2} more items
            </p>
          )}
        </div>

        <div className="mt-4 pt-3 border-t text-xs flex justify-between text-muted-foreground">
          <span>Inv: {data.invoiceNumber ?? "—"}</span>
          <span>Tax: {data.totalTax != null ? formatCurrency(data.totalTax, data.currency) : "—"}</span>
        </div>
      </CardContent>
    </Card>
  )
}
