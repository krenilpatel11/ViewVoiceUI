import { motion } from "framer-motion"
import { ShieldCheck, Code2, HeartHandshake, Globe2, Users, FileText, TrendingUp, Zap } from "lucide-react"
import { useRef, useEffect, useState } from "react"
import { useInView } from "framer-motion"

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  useEffect(() => {
    if (!inView) return
    const dur = 1400; const fps = 60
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

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.45 } },
}

const values = [
  {
    icon: Code2,
    title: "Developer First",
    desc: "Built by engineers who hate busywork. Clean REST API, structured JSON output, and SDKs coming soon.",
    color: "text-indigo-600", bg: "bg-indigo-50 dark:bg-indigo-900/20",
  },
  {
    icon: ShieldCheck,
    title: "Privacy by Default",
    desc: "SOC2-ready infrastructure. Your data is never used for training and never shared with third parties.",
    color: "text-emerald-600", bg: "bg-emerald-50 dark:bg-emerald-900/20",
  },
  {
    icon: HeartHandshake,
    title: "Radically Transparent",
    desc: "No hidden fees, no dark patterns. Straightforward pricing, honest SLAs, and proactive support.",
    color: "text-rose-600", bg: "bg-rose-50 dark:bg-rose-900/20",
  },
]

const stats = [
  { icon: Users,    label: "Businesses served",    to: 2800,  suffix: "+" },
  { icon: FileText, label: "Invoices processed",   to: 50000, suffix: "+" },
  { icon: TrendingUp,label: "Accuracy rate",       to: 99,    suffix: "%" },
  { icon: Zap,      label: "Avg. parse time (sec)",to: 10,    suffix: "s" },
]

const timeline = [
  { year: "2023 Q1", event: "Project started. MVP built with Azure Document Intelligence." },
  { year: "2023 Q3", event: "First 100 businesses onboarded. Real-time dashboard launched." },
  { year: "2024 Q1", event: "Reached 50,000 invoices processed. CSV & JSON export added." },
  { year: "2024 Q4", event: "SOC2 readiness audit completed. Multi-format support shipped." },
  { year: "2025",    event: "2,800+ businesses. Expanding to accounting software integrations." },
]

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-background">

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section className="pt-20 pb-20 md:pt-28 bg-gradient-to-br from-indigo-50/60 via-white to-white dark:from-indigo-950/20 dark:via-background dark:to-background">
        <div className="container max-w-3xl text-center space-y-5">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-bold uppercase tracking-widest text-primary"
          >
            About ViewVoice
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight"
          >
            Built to eliminate<br />
            <span className="text-gradient">manual invoice work</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            We're a small team of engineers who got tired of copying data from PDF invoices into spreadsheets.
            ViewVoice is the tool we wished existed — and now it does.
          </motion.p>
        </div>
      </section>

      {/* ── Stats ───────────────────────────────────────────────────────── */}
      <section className="py-16 border-y bg-secondary/30">
        <div className="container">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={fadeUp} className="space-y-2">
                <div className="flex justify-center">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
                <div className="text-3xl font-extrabold text-gradient">
                  <Counter to={s.to} suffix={s.suffix} />
                </div>
                <div className="text-xs text-muted-foreground font-medium">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Values ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white dark:bg-background">
        <div className="container">
          <div className="text-center mb-14 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Our values</p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">What we stand for</h2>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {values.map((v) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                className="p-6 rounded-2xl border border-border bg-white dark:bg-card card-lift shadow-card"
              >
                <div className={`h-11 w-11 rounded-xl ${v.bg} flex items-center justify-center ${v.color} mb-5`}>
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Timeline ────────────────────────────────────────────────────── */}
      <section className="py-24 bg-secondary/30">
        <div className="container max-w-2xl">
          <div className="text-center mb-14 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Our story</p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">How we got here</h2>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.45 }}
                  className="relative pl-14"
                >
                  {/* Dot */}
                  <div className="absolute left-[17px] top-1.5 h-[9px] w-[9px] rounded-full bg-primary ring-2 ring-background ring-offset-1" />
                  <div className="text-xs font-bold text-primary mb-1">{item.year}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.event}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Global blurb ────────────────────────────────────────────────── */}
      <section className="py-24 bg-white dark:bg-background">
        <div className="container flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
          <div className="flex-1 space-y-5">
            <h2 className="text-3xl font-extrabold tracking-tight">Global scale, local empathy</h2>
            <p className="text-muted-foreground leading-relaxed">
              Distributed team across 4 continents. We serve customers from San Francisco to Singapore,
              handling invoices in dozens of currencies and tax jurisdictions. We understand that compliance
              looks different everywhere — ViewVoice is built to adapt.
            </p>
          </div>
          <div className="flex-shrink-0">
            <div className="h-52 w-52 rounded-full bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center border border-indigo-100 dark:border-indigo-800">
              <Globe2 className="h-24 w-24 text-primary opacity-60" />
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
