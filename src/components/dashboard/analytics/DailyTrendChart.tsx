import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useInvoiceData } from "@/context/InvoiceContext"
import { useMemo } from "react"

const DEMO_DATA = [
  { day: "01", spend: 120 }, { day: "02", spend: 450 }, { day: "03", spend: 200 },
  { day: "04", spend: 800 }, { day: "05", spend: 350 }, { day: "06", spend: 600 },
  { day: "07", spend: 900 }, { day: "08", spend: 150 }, { day: "09", spend: 480 },
  { day: "10", spend: 720 }, { day: "11", spend: 310 }, { day: "12", spend: 550 },
  { day: "13", spend: 620 }, { day: "14", spend: 400 }, { day: "15", spend: 810 },
]

export function DailyTrendChart() {
  const { filteredInvoices, hasRealData } = useInvoiceData()

  const realData = useMemo(() => {
    const map: Record<string, number> = {}
    filteredInvoices.forEach(inv => {
      const raw = inv.data.invoiceDate ?? inv.parsedAt
      const d   = new Date(raw)
      if (isNaN(d.getTime())) return
      const key = d.toLocaleDateString("en-US", { month: "short", day: "2-digit" })
      map[key] = (map[key] ?? 0) + (inv.data.invoiceTotal ?? 0)
    })
    return Object.entries(map)
      .map(([day, spend]) => ({ day, spend }))
      .sort((a, b) => new Date(a.day).getTime() - new Date(b.day).getTime())
  }, [filteredInvoices])

  const data = hasRealData && realData.length > 0 ? realData : DEMO_DATA

  return (
    <Card className="col-span-12 lg:col-span-8">
      <CardHeader>
        <CardTitle>Daily Spend Trend</CardTitle>
        <CardDescription>
          {hasRealData ? "Spend per invoice date" : "Demo data — upload invoices to see real trends"}
        </CardDescription>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
            <XAxis
              dataKey="day"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`}
            />
            <Tooltip
              formatter={(value) => [`$${(value as number).toLocaleString()}`, "Spend"]}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Line
              type="monotone"
              dataKey="spend"
              stroke="#2563eb"
              strokeWidth={2}
              activeDot={{ r: 6 }}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
