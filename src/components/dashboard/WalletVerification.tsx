import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sun } from "lucide-react"

export function WalletVerification() {
  return (
    <Card className="col-span-12 md:col-span-6 lg:col-span-2 bg-white shadow-sm border-none p-2">
      <CardContent className="flex flex-col items-start justify-between p-6 h-full gap-4">
        <div className="bg-orange-50 p-2 rounded-full">
          <Sun className="h-6 w-6 text-orange-500" />
        </div>

        <div>
          <h3 className="font-bold text-sm">Wallet Verification</h3>
          <p className="text-xs text-muted-foreground mt-1">Enable 2-step verification to secure your wallet.</p>
        </div>

        <Button className="w-full rounded-full bg-primary hover:bg-primary/90 text-white shadow-md">Enable</Button>
      </CardContent>
    </Card>
  )
}
