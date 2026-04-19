import { Link } from "react-router-dom"
import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  ArrowRight, FileText, BarChart3, ShieldCheck, Layers,
  BrainCircuit, CheckCircle, Upload, Zap, Globe2,
  TrendingUp, Star, ChevronRight
} from "lucide-react"

// ─── Animated counter ─────────────────────────────────────────────────────
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    const dur = 1600
    const fps = 60
    const step = to / (dur / (1000 / fps))
    let cur = 0
    const id = setInterval(() => {
      cur = Math.min(cur + step, to)
      setVal(Math.floor(cur))
      if (cur >= to) clearInterval(id)
    }, 1000 / fps)
    return () => clearInterval(id)
  }, [inView, to])
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>
}

// ─── Dashboard preview card ────────────────────────────────────────────────
function DashboardPreview() {
  const bars = [40, 62, 48, 74, 55, 88, 52, 78, 65, 90, 58, 82]
  return (
    <div className="relative">
      {/* Soft glow behind the card */}
      <div className="absolute inset-[-8%] bg-indigo-500/10 blur-3xl rounded-3xl" />

      <div className="relative bg-white dark:bg-card border border-border rounded-2xl shadow-card-lg overflow-hidden">
        {/* Title bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-secondary/40">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-400" />
            <div className="h-3 w-3 rounded-full bg-yellow-400" />
            <div className="h-3 w-3 rounded-full bg-green-400" />
          </div>
          <div className="text-xs font-medium text-muted-foreground">ViewVoice — Dashboard</div>
          <div className="w-16" />
        </div>

        <div className="p-5 space-y-4">
          {/* KPI row */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Total Spend", value: "$24,830", delta: "+12%", up: true },
              { label: "Invoices",    value: "142",     delta: "+8%",  up: true },
              { label: "Avg. Value",  value: "$175",    delta: "-2%",  up: false },
            ].map((k) => (
              <div key={k.label} className="rounded-xl border border-border bg-white dark:bg-secondary/30 p-3">
                <div className="text-[10px] text-muted-foreground mb-1 font-medium">{k.label}</div>
                <div className="text-sm font-bold text-foreground">{k.value}</div>
                <div className={`text-[10px] font-semibold mt-0.5 flex items-center gap-0.5 ${k.up ? "text-emerald-600" : "text-red-500"}`}>
                  <TrendingUp className="h-2.5 w-2.5" />{k.delta}
                </div>
              </div>
            ))}
          </div>

          {/* Bar chart */}
          <div className="rounded-xl border border-border p-3 bg-white dark:bg-secondary/30">
            <div className="text-[10px] font-semibold text-muted-foreground mb-3">Monthly Spend</div>
            <div className="flex items-end gap-1 h-14">
              {bars.map((h, i) => (
                <motion.div
                  key={i}
                  className="flex-1 rounded-sm bg-gradient-brand"
                  style={{ height: `${h}%` }}
                  initial={{ scaleY: 0, originY: "bottom" }}
                  whileInView={{ scaleY: 1 }}
                  transition={{ delay: i * 0.035, duration: 0.4, ease: "easeOut" }}
                  viewport={{ once: true }}
                />
              ))}
            </div>
          </div>

          {/* Recent invoices */}
          <div className="space-y-1.5">
            {[
              { name: "Amazon",   amount: "$245.00",   status: "Paid" },
              { name: "Uber Eats",amount: "$38.50",    status: "Paid" },
              { name: "AWS",      amount: "$1,204.00", status: "Pending" },
            ].map((row) => (
              <div key={row.name} className="flex items-center justify-between rounded-lg border border-border px-3 py-2 bg-white dark:bg-secondary/30">
                <span className="text-xs font-medium text-foreground">{row.name}</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground">{row.amount}</span>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                    row.status === "Paid"
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                      : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                  }`}>
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────
const features = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Extraction",
    desc: "Azure Document Intelligence reads vendor, date, line items, and tax from any invoice format with 99%+ accuracy.",
    color: "text-indigo-600",
    bg: "bg-indigo-50 dark:bg-indigo-900/20",
  },
  {
    icon: BarChart3,
    title: "Interactive Analytics",
    desc: "Live dashboards show spend trends, top vendors, tax breakdowns, and daily patterns — no spreadsheets needed.",
    color: "text-blue-600",
    bg: "bg-blue-50 dark:bg-blue-900/20",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    desc: "End-to-end encrypted processing, SOC2-ready infrastructure, and zero data retention by default.",
    color: "text-emerald-600",
    bg: "bg-emerald-50 dark:bg-emerald-900/20",
  },
  {
    icon: Layers,
    title: "Any Invoice Format",
    desc: "PDFs, JPEGs, PNGs from thousands of vendors. Amazon, Uber, AWS, or your local supplier — it all works.",
    color: "text-amber-600",
    bg: "bg-amber-50 dark:bg-amber-900/20",
  },
  {
    icon: Zap,
    title: "Under 10 Seconds",
    desc: "From upload to fully parsed, structured data in under 10 seconds. Real-time progress feedback included.",
    color: "text-rose-600",
    bg: "bg-rose-50 dark:bg-rose-900/20",
  },
  {
    icon: Globe2,
    title: "Export Anywhere",
    desc: "Download results as CSV or JSON. Integrate with any accounting tool via our structured REST API.",
    color: "text-violet-600",
    bg: "bg-violet-50 dark:bg-violet-900/20",
  },
]

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CFO, Nexus Labs",
    quote: "ViewVoice cut our AP processing time by 80%. What used to take a full day now takes minutes.",
    rating: 5,
  },
  {
    name: "Marcus Williams",
    role: "Founder, ShipFast",
    quote: "The extraction accuracy is incredible. Even complex multi-page invoices come out perfectly structured.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Finance Lead, BuildCo",
    quote: "The dashboard visualizations help me spot spending trends I'd never catch manually.",
    rating: 5,
  },
]

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
}

// ─── Page ─────────────────────────────────────────────────────────────────
export function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-20 pb-24 md:pt-32 md:pb-36 overflow-hidden bg-white dark:bg-background">
        {/* Very subtle background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/60 via-white to-white dark:from-indigo-950/20 dark:via-background dark:to-background pointer-events-none" />

        <div className="container relative grid md:grid-cols-2 gap-14 items-center">
          {/* ── Left: copy ─────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-7"
          >
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-800 rounded-full px-3.5 py-1 text-sm font-medium text-indigo-700 dark:text-indigo-300">
              <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
              Powered by Azure Document Intelligence
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-foreground">
              Invoice analytics<br />
              <span className="text-gradient">without the manual work</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">
              Upload any invoice. AI extracts every field automatically.
              Get instant dashboards, trend reports, and export-ready data — in seconds.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Link to="/upload">
                <Button size="lg" className="h-11 px-7 text-sm font-semibold bg-gradient-brand text-white border-0 shadow-brand hover:opacity-90 hover:shadow-brand transition-all">
                  Start for free <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="outline" size="lg" className="h-11 px-7 text-sm font-medium border-border hover:border-indigo-300 hover:text-primary transition-all">
                  View dashboard
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap gap-5 pt-1 text-sm text-muted-foreground">
              {[
                { icon: CheckCircle, text: "Free to start", color: "text-emerald-500" },
                { icon: ShieldCheck, text: "SOC2 ready",    color: "text-indigo-500" },
                { icon: Zap,         text: "Under 10s",     color: "text-amber-500" },
              ].map(({ icon: Icon, text, color }) => (
                <div key={text} className="flex items-center gap-1.5">
                  <Icon className={`h-4 w-4 ${color}`} />
                  {text}
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Right: dashboard mockup ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block"
          >
            <DashboardPreview />
          </motion.div>
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────────────────────── */}
      <section className="border-y bg-secondary/40 py-10">
        <div className="container">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          >
            {[
              { to: 50000, suffix: "+", label: "Invoices processed" },
              { to: 99,    suffix: "%", label: "Extraction accuracy" },
              { to: 2800,  suffix: "+", label: "Businesses using ViewVoice" },
              { to: 10,    suffix: "s", label: "Average parse time" },
            ].map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="space-y-1">
                <div className="text-3xl font-extrabold text-gradient">
                  <Counter to={s.to} suffix={s.suffix} />
                </div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white dark:bg-background">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center mb-16 space-y-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-bold uppercase tracking-widest text-primary"
            >
              Features
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-extrabold tracking-tight"
            >
              Everything your finance team needs
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground"
            >
              One platform to capture, analyze, and act on every invoice.
            </motion.p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((f) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                className="group p-6 rounded-2xl border border-border bg-white dark:bg-card card-lift shadow-card"
              >
                <div className={`h-11 w-11 rounded-xl ${f.bg} flex items-center justify-center ${f.color} mb-5`}>
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-secondary/30">
        <div className="container">
          <div className="max-w-xl mx-auto text-center mb-16 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">How it works</p>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">From PDF to dashboard in 3 steps</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto relative">
            {/* Connector */}
            <div className="hidden md:block absolute top-[52px] left-[28%] right-[28%] h-px bg-gradient-to-r from-transparent via-indigo-300 dark:via-indigo-700 to-transparent" />

            {[
              { n: "1", icon: Upload,      title: "Upload",    desc: "Drag-and-drop a PDF, JPEG, or PNG. Any format, any vendor.",        color: "bg-indigo-600" },
              { n: "2", icon: BrainCircuit,title: "AI Parses", desc: "Azure AI extracts all fields — vendor, date, totals, line items.", color: "bg-blue-600"   },
              { n: "3", icon: BarChart3,   title: "Visualize", desc: "Your dashboard updates instantly with charts, KPIs, and trends.",  color: "bg-violet-600" },
            ].map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="flex flex-col items-center text-center space-y-4 relative z-10"
              >
                <div className={`h-[104px] w-[104px] rounded-2xl ${step.color} flex items-center justify-center shadow-brand-lg`}>
                  <step.icon className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-black text-muted-foreground/20 select-none -mb-2">{step.n}</div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed px-2">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-white dark:bg-background">
        <div className="container">
          <div className="max-w-xl mx-auto text-center mb-16 space-y-4">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Testimonials</p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Trusted by finance teams worldwide</h2>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                className="p-6 rounded-2xl border border-border bg-white dark:bg-card shadow-card card-lift"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed mb-5">"{t.quote}"</p>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Trust bar ────────────────────────────────────────────────────── */}
      <section className="py-14 border-y bg-secondary/30">
        <div className="container">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-8">
            Built on trusted infrastructure
          </p>
          <div className="flex flex-wrap justify-center gap-10 md:gap-16 text-muted-foreground/70">
            {[
              { icon: ShieldCheck, label: "Azure AI",       color: "text-blue-500"    },
              { icon: CheckCircle, label: "SOC2 Ready",     color: "text-emerald-500" },
              { icon: Layers,      label: "GDPR Compliant", color: "text-violet-500"  },
              { icon: FileText,    label: "REST API",       color: "text-amber-500"   },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex items-center gap-2 font-semibold text-sm">
                <Icon className={`h-5 w-5 ${color}`} />
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-28 bg-white dark:bg-background relative overflow-hidden">
        {/* Background accent */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/80 via-white to-blue-50/40 dark:from-indigo-950/20 dark:via-background dark:to-blue-950/10 pointer-events-none" />

        <div className="container relative max-w-3xl text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              Ready to eliminate<br />manual data entry?
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Join thousands of businesses saving hours every week. Free to start — no credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Link to="/upload">
                <Button size="lg" className="h-12 px-9 text-sm font-bold bg-gradient-brand text-white border-0 shadow-brand hover:opacity-90 transition-all">
                  Get started free <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/how-it-works">
                <Button variant="outline" size="lg" className="h-12 px-9 text-sm font-medium border-border hover:border-indigo-300 hover:text-primary transition-all">
                  See how it works
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}
