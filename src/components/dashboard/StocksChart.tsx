import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Line, LineChart, ResponsiveContainer, Tooltip } from "recharts"

const data = [
  { time: "10am", value: 12000 },
  { time: "11am", value: 16500 },
  { time: "12pm", value: 14000 },
  { time: "1pm", value: 18000 },
  { time: "2pm", value: 15500 },
  { time: "3pm", value: 19000 },
  { time: "4pm", value: 16073 },
  { time: "5pm", value: 17500 },
]

export function StocksChart() {
  return (
    <Card className="col-span-12 md:col-span-6 bg-white shadow-sm border-none p-4">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-xl font-bold">$16,073.49</CardTitle>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-medium">Main Stocks</span>
              <span className="text-xs text-muted-foreground">Extended & Limited</span>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 bg-gray-50 rounded-full text-orange-500">+ 9.3%</span>
        </div>
      </CardHeader>
      <CardContent className="h-[120px] relative mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Tooltip
              contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#e97a5e"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
