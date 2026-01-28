import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts"

const data = [
  { year: "2019", profit: 2000 },
  { year: "2020", profit: 4500 },
  { year: "2021", profit: 3800 },
  { year: "2022", profit: 9000 },
  { year: "2023", profit: 6800 },
  { year: "2024", profit: 14000 },
]

export function ProfitChart() {
  return (
    <Card className="col-span-12 lg:col-span-4 bg-white shadow-sm border-none p-4">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">Annual profits</CardTitle>
        <span className="text-xs font-semibold px-3 py-1 bg-gray-50 rounded-full cursor-pointer">2023 ▼</span>
      </CardHeader>
      <CardContent className="h-[250px] relative mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#e97a5e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#e97a5e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Tooltip
              contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
            <Area
              type="monotone"
              dataKey="profit"
              stroke="#e97a5e"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorProfit)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
