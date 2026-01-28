import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer } from "recharts"
import { Button } from "@/components/ui/button"

const data = [
  { day: "Mon", income: 4000, expense: 2400 },
  { day: "Tue", income: 3000, expense: 1398 },
  { day: "Wed", income: 2000, expense: 9800 },
  { day: "Thu", income: 2780, expense: 3908 },
  { day: "Fri", income: 1890, expense: 4800 },
  { day: "Sat", income: 2390, expense: 3800 },
  { day: "Sun", income: 3490, expense: 4300 },
]

export function ActivityManager() {
  return (
    <Card className="col-span-12 lg:col-span-4 bg-white shadow-sm border-none p-4">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">Activity manager</CardTitle>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8"><span className="sr-only">Menu</span>⋮</Button>
        </div>
        {/* Filters row inside content really */}
      </CardHeader>

      <CardContent>
        <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
          {/* Filter pills */}
          <div className="flex items-center bg-gray-100 rounded-full px-2 py-1">
            <SearchIcon className="h-4 w-4 text-gray-400 mr-2" />
            <input placeholder="Search in activities..." className="bg-transparent border-none text-xs outline-none w-32" />
          </div>
          <span className="text-xs bg-gray-100 px-3 py-1 rounded-full whitespace-nowrap">Team •</span>
          <span className="text-xs bg-gray-100 px-3 py-1 rounded-full whitespace-nowrap">Insights x</span>
          <span className="text-xs bg-gray-100 px-3 py-1 rounded-full whitespace-nowrap">Today x</span>
        </div>

        <div className="flex items-end gap-4">
          <div className="flex-1">
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-2xl font-bold">$43.20</span>
              <span className="text-xs text-muted-foreground uppercase">USD</span>
            </div>

            <div className="h-[120px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} barGap={4}>
                  <Bar dataKey="income" fill="#e97a5e" radius={[2, 2, 0, 0]} />
                  <Bar dataKey="expense" fill="#f3f4f6" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Vertical stepped list "Business plans" */}
          <div className="w-1/3 flex flex-col gap-4 text-xs">
            <div className="font-semibold mb-1">Business plans</div>
            <div className="flex items-center gap-2">
              <div className="bg-orange-100 p-1 rounded-full text-orange-600 font-bold">loans</div>
              <span>Bank loans</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-orange-600 p-1.5 rounded-full text-white text-[8px]">il</div>
              <span>Accounting</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-orange-600 p-1.5 rounded-full text-white text-[8px]">HR</div>
              <span>HR management</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function SearchIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}
