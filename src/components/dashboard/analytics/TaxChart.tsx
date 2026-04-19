import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useInvoiceData } from "@/context/InvoiceContext"

const COLORS = ["#3b82f6", "#f43f5e"]

export function TaxChart() {
  const { displayKpis: kpis, hasRealData, formatAmount } = useInvoiceData()

  const netAmount = kpis.totalSpend - kpis.totalTax
  const data = [
    { name: "Net Amount", value: Math.max(netAmount, 0) },
    { name: "Tax",        value: kpis.totalTax },
  ]

  return (
    <Card className="col-span-12 md:col-span-6 lg:col-span-4">
      <CardHeader>
        <CardTitle>Tax Distribution</CardTitle>
        <CardDescription>
          {hasRealData ? "Tax vs. net spend" : "Demo data"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="45%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [formatAmount(value as number), ""]}
              />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
