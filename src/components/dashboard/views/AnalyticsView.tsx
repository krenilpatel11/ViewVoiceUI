import { CategoryPieChart } from "@/components/dashboard/analytics/CategoryPieChart"
import { DailyTrendChart } from "@/components/dashboard/analytics/DailyTrendChart"
import { Button } from "@/components/ui/button"
import { Download, Calendar } from "lucide-react"

export function AnalyticsView() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium">Detailed Analysis</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="mr-2 h-4 w-4" />
            Last 30 Days
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-12">
        <DailyTrendChart />
        <div className="col-span-12 md:col-span-4">
          <CategoryPieChart />
        </div>
      </div>
    </div>
  )
}
