import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Edit2 } from "lucide-react"

export function VisaCard() {
  return (
    <Card className="col-span-12 md:col-span-6 lg:col-span-4 bg-white shadow-sm border-none p-2">
      <CardContent className="flex flex-col h-full justify-between p-6">
        <div className="flex justify-between items-start mb-6">
          {/* Logo */}
          <span className="font-extrabold text-lg tracking-normal">VISA</span>
          <Button variant="outline" className="rounded-full text-xs h-8">Direct Debits ▼</Button>
        </div>

        <div className="space-y-4">
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground w-1/2">Linked to main account</p>
            <p className="text-xl font-bold tracking-widest">**** 2719</p>
          </div>

          <div className="flex gap-2">
            <Button className="rounded-full px-8 bg-black text-white hover:bg-gray-800 shadow-md">Receive</Button>
            <Button variant="secondary" className="rounded-full px-8 bg-gray-50 text-black hover:bg-gray-100 shadow-sm border-none">Send</Button>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Monthly regular fee</p>
            <p className="text-lg font-bold">$ 25.00</p>
          </div>
          <Button variant="ghost" className="text-orange-500 hover:text-orange-600 hover:bg-orange-50 text-xs px-2 gap-1">
            <div className="bg-orange-500 rounded-full p-1"><Edit2 className="h-3 w-3 text-white" /></div>
            Edit cards limitation
          </Button>
        </div>

      </CardContent>
    </Card>
  )
}
