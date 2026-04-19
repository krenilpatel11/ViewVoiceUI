import { Link, useLocation } from "react-router-dom"
import { useState, useEffect } from "react"
import { Menu, Moon, Sun, FileBarChart2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/providers/theme-provider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about",        label: "About" },
  { href: "/contact",      label: "Contact" },
]

export function Navbar() {
  const { setTheme } = useTheme()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-200",
        scrolled
          ? "bg-white/90 dark:bg-background/90 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-white dark:bg-background border-b border-transparent"
      )}
    >
      <div className="container flex h-16 items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="h-8 w-8 rounded-xl bg-gradient-brand flex items-center justify-center shadow-brand transition-transform group-hover:scale-105">
            <FileBarChart2 className="h-4.5 w-4.5 text-white h-[18px] w-[18px]" />
          </div>
          <span className="text-lg font-bold tracking-tight text-foreground">
            View<span className="text-gradient">Voice</span>
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={cn(
                "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                location.pathname === link.href
                  ? "text-primary bg-indigo-50 dark:bg-indigo-900/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Dashboard link */}
          <Link to="/dashboard" className="hidden md:block">
            <Button variant="ghost" size="sm" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Dashboard
            </Button>
          </Link>

          {/* CTA */}
          <Link to="/upload" className="hidden md:block">
            <Button size="sm" className="h-8 px-4 text-sm font-semibold bg-gradient-brand text-white border-0 shadow-brand hover:opacity-90 transition-all">
              Upload Invoice
            </Button>
          </Link>

          {/* Theme toggle */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTheme("light")}>Light</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("dark")}>Dark</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme("system")}>System</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile hamburger */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden h-8 w-8 rounded-lg">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 pt-10">
              {/* Mobile logo */}
              <div className="flex items-center gap-2.5 mb-8 px-2">
                <div className="h-8 w-8 rounded-xl bg-gradient-brand flex items-center justify-center">
                  <FileBarChart2 className="h-[18px] w-[18px] text-white" />
                </div>
                <span className="text-lg font-bold tracking-tight">
                  View<span className="text-gradient">Voice</span>
                </span>
              </div>

              <nav className="flex flex-col gap-1 mb-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors",
                      location.pathname === link.href
                        ? "text-primary bg-indigo-50 dark:bg-indigo-900/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="border-t border-border pt-5 space-y-2 px-1">
                <Link to="/dashboard" onClick={() => setOpen(false)}>
                  <Button variant="outline" className="w-full justify-start text-sm font-medium">
                    Dashboard
                  </Button>
                </Link>
                <Link to="/upload" onClick={() => setOpen(false)}>
                  <Button className="w-full justify-start text-sm font-semibold bg-gradient-brand text-white border-0">
                    Upload Invoice
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
