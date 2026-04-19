import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useInvoiceData } from "@/context/InvoiceContext"

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"]

const DEMO_DATA = [
  { name: "Software",        value: 4500 },
  { name: "Office Supplies", value: 1200 },
  { name: "Travel",          value: 3100 },
  { name: "Marketing",       value: 2100 },
  { name: "Services",        value: 1800 },
]

export function CategoryPieChart() {
  const { displayTopVendors, hasRealData } = useInvoiceData()

  // When real data exists, use vendors as "categories" (invoices lack category field)
  const data = hasRealData
    ? displayTopVendors.map(v => ({ name: v.vendor, value: v.amount }))
    : DEMO_DATA

  return (
    <Card className="col-span-4">
      <CardHeader>
        <CardTitle>{hasRealData ? "Spend by Vendor" : "Spend by Category"}</CardTitle>
        <CardDescription>
          {hasRealData ? "Distribution across your vendors" : "Demo data — upload invoices to see real breakdown"}
        </CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="45%"
              labelLine={false}
              outerRadius={110}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [`$${(value as number).toLocaleString()}`, "Amount"]}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
