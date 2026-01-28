import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useInvoice } from "@/hooks/useInvoice"
import { Receipt } from "lucide-react"

export function InvoiceCard() {
  const { data, loading, error } = useInvoice()

  if (loading) return (
    <Card className="col-span-12 md:col-span-6 lg:col-span-4 bg-white shadow-sm border-none p-2 opacity-50"><CardContent className="p-6">Loading invoice...</CardContent></Card>
  )
  if (error || !data) return (
    <Card className="col-span-12 md:col-span-6 lg:col-span-4 bg-white shadow-sm border-none p-2 text-red-500"><CardContent className="p-6">Failed to load invoice</CardContent></Card>
  )

  return (
    <Card className="col-span-12 md:col-span-6 lg:col-span-4 bg-white shadow-sm border-none p-2">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <div className="bg-orange-100 p-2 rounded-full">
            <Receipt className="h-4 w-4 text-orange-600" />
          </div>
          <CardTitle className="text-sm font-medium">Recent Invoice</CardTitle>
        </div>
        <span className="text-xs font-mono bg-gray-50 px-2 py-1 rounded text-muted-foreground">{data.invoiceDate}</span>
      </CardHeader>

      <CardContent className="pt-4">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-xs text-muted-foreground">{data.vendorName}</p>
            <p className="text-xl font-bold">{data.currency} {data.invoiceTotal}</p>
          </div>
          <span className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full font-medium">Paid</span>
        </div>

        <div className="space-y-3 bg-gray-50/50 p-3 rounded-xl">
          {data.items.slice(0, 2).map((item, i) => (
            <div key={i} className="flex justify-between items-start text-xs">
              <span className="line-clamp-1 w-2/3 text-gray-600" title={item.itemDescription}>{item.itemDescription}</span>
              <span className="font-semibold">{item.unitPrice}</span>
            </div>
          ))}
          {data.items.length > 2 && <p className="text-[10px] text-muted-foreground text-center">+ {data.items.length - 2} more items</p>}
        </div>

        <div className="mt-4 pt-3 border-t text-xs flex justify-between text-muted-foreground">
          <span>Inv: {data.invoiceNumber}</span>
          <span>Tax: {data.totalTax}</span>
        </div>
      </CardContent>
    </Card>
  )
}
