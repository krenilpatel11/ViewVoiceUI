import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Upload, ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useInvoiceData } from "@/context/InvoiceContext"

export function WelcomeBanner() {
  const { hasRealData, displayKpis } = useInvoiceData()

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-2xl border border-indigo-100 dark:border-indigo-900/50 bg-gradient-to-r from-indigo-50 via-white to-blue-50/60 dark:from-indigo-950/30 dark:via-background dark:to-blue-950/20 p-6 md:p-8"
    >
      {/* Background decoration */}
      <div className="absolute right-0 top-0 h-full w-64 bg-gradient-to-l from-indigo-100/40 dark:from-indigo-900/20 to-transparent pointer-events-none" />
      <div className="absolute right-8 top-1/2 -translate-y-1/2 h-24 w-24 rounded-full bg-indigo-200/30 dark:bg-indigo-800/20 blur-2xl pointer-events-none" />

      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
            <Sparkles className="h-4 w-4" />
            {hasRealData ? "Your analytics are live" : "Welcome to ViewVoice"}
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
            {hasRealData
              ? `You've processed ${displayKpis.count} invoice${displayKpis.count !== 1 ? "s" : ""}`
              : "Upload your first invoice"}
          </h2>
          <p className="text-sm text-muted-foreground max-w-md">
            {hasRealData
              ? "Your dashboard is updated in real-time. Use the filters to explore spending by vendor or date range."
              : "Drag-and-drop a PDF or JPEG receipt and AI will extract every field automatically — no manual entry required."}
          </p>
        </div>

        <div className="flex-shrink-0">
          <Link to="/upload">
            <Button size="lg" className="h-10 px-6 text-sm font-semibold bg-gradient-brand text-white border-0 shadow-brand hover:opacity-90 transition-all">
              <Upload className="mr-2 h-4 w-4" />
              {hasRealData ? "Upload another" : "Get started"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
