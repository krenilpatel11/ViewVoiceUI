import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Clock } from "lucide-react"

interface StatsCardProps {
  label: string
  amount: string
  icon?: React.ReactNode
  type?: "income" | "paid"
}

export function StatsCard({ label, amount, type = "income" }: StatsCardProps) {
  return (
    <Card className="col-span-12 md:col-span-6 lg:col-span-4 bg-white shadow-sm border-none p-2 relative overflow-hidden">
      <CardContent className="flex flex-col justify-between p-6 h-full">
        <div className="flex justify-between items-center mb-4">
          <div className="h-8 w-8 rounded-full border flex items-center justify-center">
            <Clock className="h-4 w-4 text-black" />
          </div>
          <span className="text-xs font-semibold px-3 py-1 bg-gray-50 rounded-full">Weekly ▼</span>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold mt-1">{amount}</p>
        </div>

        {type === "paid" && (
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-orange-500 cursor-pointer">
            <div className="bg-orange-100 p-1 rounded-full"><ArrowRight className="h-3 w-3" /></div>
            View on chart mode
          </div>
        )}
      </CardContent>
    </Card>
  )
}
