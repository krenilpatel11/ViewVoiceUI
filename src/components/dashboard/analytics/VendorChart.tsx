import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useInvoiceData } from "@/context/InvoiceContext"

export function VendorChart() {
  const { displayTopVendors: data, hasRealData, formatAmount } = useInvoiceData()

  return (
    <Card className="col-span-12 lg:col-span-4">
      <CardHeader>
        <CardTitle>Top Vendors</CardTitle>
        <CardDescription>
          {hasRealData ? "By total spend" : "Demo data"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical" margin={{ left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} opacity={0.2} />
              <XAxis type="number" hide />
              <YAxis
                dataKey="vendor"
                type="category"
                tickLine={false}
                axisLine={false}
                width={80}
                fontSize={12}
                tickFormatter={(v: string) => v.length > 10 ? v.slice(0, 10) + "…" : v}
              />
              <Tooltip
                cursor={{ fill: "transparent" }}
                contentStyle={{ borderRadius: "8px", border: "none" }}
                formatter={(value) => [formatAmount(value as number), "Spend"]}
              />
              <Bar dataKey="amount" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
