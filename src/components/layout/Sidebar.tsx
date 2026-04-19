import { NavLink } from "react-router-dom"
import { LayoutDashboard, CloudUpload, Share2, FileBarChart2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const items = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/upload",    icon: CloudUpload,     label: "Upload"    },
]

export function Sidebar() {
  return (
    <TooltipProvider delayDuration={200}>
      <aside className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-1 bg-white dark:bg-card border border-border rounded-2xl px-1.5 py-2 shadow-card-lg">
        {/* Logo dot */}
        <div className="h-7 w-7 rounded-xl bg-gradient-brand flex items-center justify-center mb-1">
          <FileBarChart2 className="h-[14px] w-[14px] text-white" />
        </div>

        <div className="w-full h-px bg-border my-1" />

        {items.map(({ to, icon: Icon, label }) => (
          <Tooltip key={to}>
            <TooltipTrigger asChild>
              <NavLink to={to}>
                {({ isActive }) => (
                  <Button
                    variant="ghost"
                    size="icon"
                    className={cn(
                      "h-9 w-9 rounded-xl transition-colors",
                      isActive
                        ? "bg-indigo-50 dark:bg-indigo-900/30 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </Button>
                )}
              </NavLink>
            </TooltipTrigger>
            <TooltipContent side="right" className="text-xs">
              {label}
            </TooltipContent>
          </Tooltip>
        ))}

        <div className="w-full h-px bg-border my-1" />

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({ title: "ViewVoice", url: window.location.href })
                } else {
                  navigator.clipboard.writeText(window.location.href)
                }
              }}
            >
              <Share2 className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right" className="text-xs">Share</TooltipContent>
        </Tooltip>
      </aside>
    </TooltipProvider>
  )
}
