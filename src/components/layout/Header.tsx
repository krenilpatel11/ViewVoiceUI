import { Search, Plus, Menu, Home, UploadCloud, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Link, useNavigate } from "react-router-dom"
import { useTheme } from "@/providers/theme-provider"
import { useState } from "react"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function Header() {
  const { setTheme } = useTheme()
  const navigate = useNavigate()
  const [search, setSearch] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (search.trim()) {
      // Navigate to dashboard with search param
      navigate(`/dashboard?q=${encodeURIComponent(search.trim())}`)
    }
  }

  return (
    <header className="flex w-full items-center justify-between px-4 sm:px-8 py-4 sm:py-6 gap-4">
      {/* Left: Brand + Mobile menu */}
      <div className="flex items-center gap-3">
        {/* Mobile hamburger */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden rounded-full h-10 w-10">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64">
            <div className="flex flex-col gap-6 pt-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-lg">
                  Nº
                </div>
                <div>
                  <p className="font-bold">Financial</p>
                  <p className="text-xs text-muted-foreground">Dashboard</p>
                </div>
              </div>
              <div className="h-px bg-border" />
              <nav className="flex flex-col gap-2">
                <Link to="/dashboard">
                  <Button variant="ghost" className="w-full justify-start gap-3">
                    <Home className="h-4 w-4" /> Dashboard
                  </Button>
                </Link>
                <Link to="/upload">
                  <Button variant="ghost" className="w-full justify-start gap-3">
                    <UploadCloud className="h-4 w-4" /> Upload Invoice
                  </Button>
                </Link>
              </nav>
              <div className="h-px bg-border" />
              <Link to="/">
                <Button variant="outline" className="w-full rounded-full">Back to Home</Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>

        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black dark:bg-white text-white dark:text-black font-bold text-base">
            Nº
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-bold text-base leading-tight">Financial</span>
            <span className="text-muted-foreground text-xs font-light">Dashboard</span>
          </div>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Upload shortcut (desktop) */}
        <Link to="/upload" className="hidden md:block">
          <Button variant="outline" size="sm" className="rounded-full gap-2">
            <Plus className="h-4 w-4" /> New Invoice
          </Button>
        </Link>

        {/* Plus on mobile */}
        <Link to="/upload" className="md:hidden">
          <Button variant="outline" size="icon" className="rounded-full h-10 w-10 shadow-sm">
            <Plus className="h-4 w-4 text-gray-500" />
          </Button>
        </Link>

        {/* Theme toggle */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="rounded-full h-10 w-10 shadow-sm">
              <Sun className="h-[1.1rem] w-[1.1rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-[1.1rem] w-[1.1rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme("light")}>Light</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>Dark</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>System</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* User avatar */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="h-10 w-10 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm flex-shrink-0">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Dwayne" alt="User" />
          </div>
          <div className="hidden md:flex flex-col">
            <span className="text-sm font-semibold">Your Account</span>
            <span className="text-xs text-muted-foreground">Dashboard User</span>
          </div>
        </div>

        {/* Search (desktop) */}
        <form onSubmit={handleSearch} className="relative hidden lg:block">
          <Button
            type="submit"
            variant="outline"
            size="icon"
            className="absolute left-0 rounded-full h-10 w-10 border-none shadow-sm bg-muted/50 z-10"
          >
            <Search className="h-4 w-4 text-gray-500" />
          </Button>
          <Input
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-12 pr-4 h-10 rounded-full border-none shadow-sm bg-muted/50 placeholder:text-gray-400 w-[180px] focus-visible:ring-0 focus-visible:bg-background transition-all"
            placeholder="Search..."
          />
        </form>
      </div>
    </header>
  )
}
