import { motion } from "framer-motion"
import { ShieldCheck, Code2, HeartHandshake, Globe2 } from "lucide-react"

export function AboutPage() {
  return (
    <div className="min-h-screen bg-background pt-20 mb-20">
      {/* Hero */}
      <section className="container py-12 md:py-20 text-center space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 2}}
          className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600"
        >
          Empowering Business with Clarity
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          We're building the financial nervous system for the modern enterprise, driven by AI and developer-first principles.
        </motion.p>
      </section>

      {/* Values Grid */}
      <section className="container py-16">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Code2, title: "Developer First", desc: "Built by engineers, for engineers. We prioritize clean APIs and robust documentation." },
            { icon: ShieldCheck, title: "Privacy Focused", desc: "Your data is yours. We are SOC2 Type II compliant and never train on customer data without consent." },
            { icon: HeartHandshake, title: "Transparent", desc: "No hidden fees, no dark patterns. Just honest software that works." }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="p-6 rounded-2xl border bg-card/50 backdrop-blur-sm hover:shadow-lg transition-transform hover:-translate-y-1"
            >
              <item.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Global Section */}
      <section className="py-24 bg-muted/30">
        <div className="container flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-bold">Global Scale, Local Touch</h2>
            <p className="text-lg text-muted-foreground">
              Headquartered in San Francisco with a distributed team across 5 continents, ViewVoice serves thousands of customers worldwide.
              We understand the nuances of global commerce and tax compliance.
            </p>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="h-64 w-64 bg-primary/10 rounded-full flex items-center justify-center animate-pulse">
              <Globe2 className="h-32 w-32 text-primary" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
