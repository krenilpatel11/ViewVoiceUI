import { Card, CardContent } from "@/components/ui/card"
import { Lock } from "lucide-react"

export function SystemLock() {
  return (
    <Card className="col-span-6 md:col-span-3 lg:col-span-2 bg-white shadow-sm border-none p-2 flex flex-col items-center justify-center">
      <CardContent className="flex flex-col items-center justify-center p-4 gap-4">
        <div className="flex flex-col items-center gap-1 mb-2">
          <Lock className="h-5 w-5 text-black" />
          <span className="text-xs text-muted-foreground font-medium">System Lock</span>
        </div>

        <div className="relative h-24 w-24 flex items-center justify-center">
          {/* Simple SVG Circle Progress */}
          <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-gray-100"
              d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="text-black"
              strokeDasharray="36, 100"
              d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-sm font-bold text-white bg-black rounded-full px-2 py-1 text-[10px] leading-tight flex flex-col items-center justify-center w-16 h-16">
              <span className="text-lg">36%</span>
              <span className="text-[8px] font-normal opacity-80">Growth rate</span>
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
