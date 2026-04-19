import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { FileText, BrainCircuit, ShieldCheck, BarChart3, Download, FileJson, ArrowRight, Info } from "lucide-react"

const steps = [
  {
    id: 1,
    title: "Upload & Ingest",
    icon: FileText,
    color: "bg-indigo-600",
    desc: "Drag and drop your invoice. We support PDF, JPEG, and PNG up to 10MB.",
    visual: (
      <div className="flex flex-col items-center gap-3 w-full">
        <div className="border-2 border-dashed border-indigo-200 dark:border-indigo-800 rounded-xl p-8 bg-indigo-50/50 dark:bg-indigo-900/10 flex flex-col items-center gap-2 w-full">
          <FileText className="h-10 w-10 text-indigo-400" />
          <div className="text-xs font-medium text-muted-foreground">invoice_2024_q4.pdf</div>
          <div className="text-[10px] text-muted-foreground/70">Drop file or click to browse</div>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    title: "AI Extraction",
    icon: BrainCircuit,
    color: "bg-blue-600",
    desc: "Azure Document Intelligence identifies vendor, date, totals, and every line item.",
    visual: (
      <div className="bg-slate-900 rounded-xl p-4 font-mono text-xs text-green-400 w-full shadow-card-lg">
        <div className="flex gap-1.5 mb-3">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
        </div>
        <div className="text-slate-500 mb-1">// Extracted data</div>
        <div>{"{"}</div>
        <div className="pl-4"><span className="text-blue-300">"vendor"</span>: <span className="text-amber-300">"Amazon"</span>,</div>
        <div className="pl-4"><span className="text-blue-300">"total"</span>: <span className="text-emerald-300">245.00</span>,</div>
        <div className="pl-4"><span className="text-blue-300">"date"</span>: <span className="text-amber-300">"2024-11-15"</span>,</div>
        <div className="pl-4"><span className="text-blue-300">"tax"</span>: <span className="text-emerald-300">19.60</span></div>
        <div>{"}"}</div>
      </div>
    ),
  },
  {
    id: 3,
    title: "Validation",
    icon: ShieldCheck,
    color: "bg-emerald-600",
    desc: "Data is normalized to a common schema. Currency and tax validation runs automatically.",
    visual: (
      <div className="flex flex-col gap-2 w-full">
        {[
          { label: "Schema validation", status: "Pass",    ok: true  },
          { label: "Tax calculation",   status: "Pass",    ok: true  },
          { label: "Currency format",   status: "Pass",    ok: true  },
          { label: "Duplicate check",   status: "Pending", ok: false },
        ].map((row) => (
          <div key={row.label} className="flex justify-between items-center border border-border rounded-lg px-3 py-2 bg-white dark:bg-card text-xs">
            <span className="font-medium text-foreground">{row.label}</span>
            <span className={`font-semibold px-2 py-0.5 rounded-full text-[10px] ${
              row.ok
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
            }`}>
              {row.status}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 4,
    title: "Analytics Dashboard",
    icon: BarChart3,
    color: "bg-violet-600",
    desc: "Processed data feeds into your live dashboard for real-time spend analysis and trend detection.",
    visual: (
      <div className="w-full rounded-xl border border-border p-3 bg-white dark:bg-card">
        <div className="text-[10px] font-semibold text-muted-foreground mb-2">Monthly Spend</div>
        <div className="flex items-end gap-1 h-16">
          {[35, 55, 40, 70, 60, 85, 50, 90, 65, 80, 45, 75].map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-sm bg-gradient-brand opacity-80"
              style={{ height: `${h}%` }}
              initial={{ scaleY: 0, originY: "bottom" }}
              whileInView={{ scaleY: 1 }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              viewport={{ once: true }}
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 5,
    title: "Export & Sync",
    icon: Download,
    color: "bg-rose-600",
    desc: "Export to CSV or JSON for any downstream tool. Webhook integrations coming soon.",
    visual: (
      <div className="flex gap-4 items-center justify-center w-full">
        {[
          { label: "JSON", icon: FileJson,  color: "text-indigo-600", bg: "bg-indigo-50 dark:bg-indigo-900/20", border: "border-indigo-200 dark:border-indigo-800" },
          { label: "CSV",  icon: FileText, color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/20", border: "border-emerald-200 dark:border-emerald-800" },
        ].map((f) => (
          <div key={f.label} className="flex flex-col items-center gap-2">
            <div className={`h-14 w-14 ${f.bg} rounded-xl flex items-center justify-center border ${f.border}`}>
              <f.icon className={`h-6 w-6 ${f.color}`} />
            </div>
            <span className="text-xs font-semibold text-muted-foreground">.{f.label.toLowerCase()}</span>
          </div>
        ))}
      </div>
    ),
  },
]

export function HowItWorks() {
  return (
    <div className="min-h-screen bg-white dark:bg-background">

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <section className="pt-20 pb-16 md:pt-28 text-center bg-gradient-to-br from-indigo-50/60 via-white to-white dark:from-indigo-950/20 dark:via-background dark:to-background">
        <div className="container max-w-2xl space-y-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-bold uppercase tracking-widest text-primary"
          >
            The process
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight"
          >
            From messy PDF to <span className="text-gradient">actionable insights</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="text-lg text-muted-foreground"
          >
            Five automated steps. Zero manual data entry.
          </motion.p>
        </div>
      </section>

      {/* ── Timeline ───────────────────────────────────────────────────── */}
      <TooltipProvider>
        <div className="container max-w-5xl pb-28 relative">
          {/* Vertical guide line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-28 w-px bg-border md:-translate-x-1/2" />

          <div className="space-y-16 md:space-y-20">
            {steps.map((step, i) => {
              const isEven = i % 2 === 0
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-16 ${isEven ? "" : "md:flex-row-reverse"}`}
                >
                  {/* ── Center node ──────────────────────────── */}
                  <div className="absolute left-0 top-4 md:top-auto md:left-1/2 md:-translate-x-1/2 z-10">
                    <div className={`h-14 w-14 rounded-2xl ${step.color} flex items-center justify-center shadow-brand`}>
                      <step.icon className="h-6 w-6 text-white" />
                    </div>
                  </div>

                  {/* ── Text side ────────────────────────────── */}
                  <div className={`flex-1 pl-20 md:pl-0 ${isEven ? "md:text-right" : "md:text-left"}`}>
                    <div className="flex items-center gap-2 mb-1.5 md:justify-end">
                      {!isEven && <div className="text-3xl font-black text-muted-foreground/15 select-none">0{step.id}</div>}
                      <h3 className="text-xl font-bold flex items-center gap-1.5">
                        {step.title}
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="h-3.5 w-3.5 text-muted-foreground/60 hover:text-primary transition-colors cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent><p className="max-w-xs text-xs">{step.desc}</p></TooltipContent>
                        </Tooltip>
                      </h3>
                      {isEven && <div className="text-3xl font-black text-muted-foreground/15 select-none">0{step.id}</div>}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed hidden md:block">{step.desc}</p>
                  </div>

                  {/* ── Visual side ──────────────────────────── */}
                  <div className="flex-1 w-full pl-20 md:pl-0">
                    <div className="rounded-2xl border border-border bg-secondary/30 p-5 shadow-card">
                      {step.visual}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </TooltipProvider>

      {/* ── CTA ────────────────────────────────────────────────────────── */}
      <section className="py-20 border-t bg-secondary/30">
        <div className="container text-center space-y-5">
          <h2 className="text-3xl font-extrabold tracking-tight">Ready to try it yourself?</h2>
          <p className="text-muted-foreground">Upload your first invoice in under a minute — no account required.</p>
          <Link to="/upload">
            <Button size="lg" className="h-11 px-8 text-sm font-bold bg-gradient-brand text-white border-0 shadow-brand hover:opacity-90 transition-all">
              Upload an invoice <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
