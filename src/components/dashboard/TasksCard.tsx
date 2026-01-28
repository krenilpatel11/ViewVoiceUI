import { Card, CardContent } from "@/components/ui/card"

export function TasksCard() {
  return (
    <Card className="col-span-6 md:col-span-3 lg:col-span-2 bg-white shadow-sm border-none p-2">
      <CardContent className="flex flex-col justify-center p-6 gap-2 h-full">
        <div className="h-8 w-8 rounded-full border flex items-center justify-center mb-2">
          <div className="h-4 w-4 rounded-full border-[3px] border-black/80" />
          {/* Minimal icon mimicking the clock/pie in screenshot */}
        </div>

        <div>
          <p className="text-lg font-bold">13 Days</p>
          <p className="text-[10px] text-muted-foreground">109 hours, 23 minutes</p>
        </div>

        {/* Dot grid */}
        <div className="grid grid-cols-10 gap-1 mt-2">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className={`h-1.5 w-1.5 rounded-full ${i < 13 ? 'bg-[#e97a5e]' : 'bg-gray-200'}`} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
