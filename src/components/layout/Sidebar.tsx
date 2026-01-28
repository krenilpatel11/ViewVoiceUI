import { Share2, LayoutDashboard, CloudUpload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

export function Sidebar() {
  return (
    <div className="fixed left-6 top-1/3 z-50 flex flex-col gap-4 rounded-full bg-white p-2 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      {/* Actually the screenshot shows a pill with + and share, separated by nothing or space */}
      <div className="flex flex-col items-center gap-2">
        {/* Vertical Pill container */}
        <div className="flex flex-col items-center gap-4 py-2">
          <Link to="/">
            <Button variant="ghost" size="icon" className="h-10 w-10 hover:bg-gray-100 rounded-full">
              <LayoutDashboard className="h-5 w-5 text-gray-600" />
            </Button>
          </Link>
          <Link to="/upload">
            <Button variant="ghost" size="icon" className="h-10 w-10 hover:bg-gray-100 rounded-full">
              <CloudUpload className="h-5 w-5 text-gray-600" />
            </Button>
          </Link>
          <div className="w-8 h-[1px] bg-gray-100" />
          <Button variant="ghost" size="icon" className="h-10 w-10 hover:bg-gray-100 rounded-full">
            <Share2 className="h-5 w-5 text-gray-600" />
          </Button>
        </div>
      </div>
    </div>
  )
}
