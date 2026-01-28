import { Search, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Header() {
  return (
    <header className="flex w-full items-center justify-between px-8 py-6">
      <div className="flex items-center gap-4">
        {/* Logo / Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white font-bold text-lg">
            Nº
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-tight">Financial</span>
            <span className="text-muted-foreground text-sm font-light">Dashboard</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Add Button */}
        <Button variant="outline" size="icon" className="rounded-full h-12 w-12 border-none shadow-sm bg-white hover:bg-gray-50">
          <Plus className="h-5 w-5 text-gray-500" />
        </Button>

        {/* User Profile */}
        <div className="flex items-center gap-3 bg-transparent">
          <div className="h-12 w-12 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm">
            {/* Placeholder for user image */}
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Dwayne" alt="User" />
          </div>
          <div className="hidden md:flex flex-col">
            <span className="text-sm font-semibold">Dwayne Tatum</span>
            <span className="text-xs text-muted-foreground">CEO Assistant</span>
          </div>
        </div>

        {/* Search */}
        <div className="relative hidden md:block">
          <Button variant="outline" size="icon" className="absolute left-0 rounded-full h-12 w-12 border-none shadow-sm bg-white z-10">
            <Search className="h-5 w-5 text-gray-500" />
          </Button>
          <Input
            className="pl-14 pr-4 h-12 rounded-full border-none shadow-sm bg-transparent placeholder:text-gray-400 w-[200px] focus-visible:ring-0 focus-visible:bg-white transition-all"
            placeholder="Start searching here ..."
          />
        </div>

        {/* Mic - Mobile/Desktop */}
        <Button variant="outline" size="icon" className="rounded-full h-12 w-12 border-none shadow-sm bg-white hover:bg-gray-50 lg:hidden block">
          <Search className="h-5 w-5 text-gray-500" />
        </Button>
      </div>
    </header>
  )
}
