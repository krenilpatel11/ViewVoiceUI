import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ArrowRight, FileText, BarChart3, ShieldCheck, Layers, BrainCircuit, CheckCircle } from "lucide-react"

export function LandingPage() {
  const containerVars = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  }

  const itemVars = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-20 md:pt-32 md:pb-32">
        {/* Abstract Background Gradient */}
        <div className="absolute inset-0 bg-background z-[-1]">
          <div className="absolute top-0 right-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-0 left-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[100px]" />
        </div>

        <div className="container flex flex-col items-center text-center gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl space-y-4"
          >
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
              Now with GPT-4 Parsing
            </div>
            <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight">
              Turn Invoices Into <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-600">Insights</span>
            </h1>
            <p className="text-xl text-muted-foreground md:text-2xl max-w-2xl mx-auto">
              AI-powered analytics that reads your receipts, categorizes spending, and visualize profits in seconds.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/upload">
              <Button size="lg" className="rounded-full h-12 px-8 text-lg shadow-lg hover:shadow-primary/25">
                Upload Invoice <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline" size="lg" className="rounded-full h-12 px-8 text-lg border-2">
                View Dashboard
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-20 bg-secondary/20">
        <div className="container">
          <div className="text-center mb-12 space-y-2">
            <h2 className="text-3xl font-bold tracking-tight md:text-5xl">Why ViewVoice?</h2>
            <p className="text-muted-foreground text-lg">Everything you need to manage business finances without the headache.</p>
          </div>

          <motion.div
            variants={containerVars}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { title: "AI Extraction", icon: BrainCircuit, desc: "Instantly captures vendor, date, total, and tax data with 99% accuracy." },
              { title: "Smart Analytics", icon: BarChart3, desc: "Visualize trends over time and spot spending anomalies automatically." },
              { title: "Secure Processing", icon: ShieldCheck, desc: "Enterprise-grade encryption keeps your financial data safe and private." },
              { title: "Multi-Vendor", icon: Layers, desc: "Works with thousands of invoice formats from Uber to AWS." }
            ].map((feature, i) => (
              <motion.div key={i} variants={itemVars}>
                <Card className="h-full border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription className="text-base pt-2">{feature.desc}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Step Lines for desktop */}
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-transparent via-border to-transparent z-[-1]" />

            {[
              { step: 1, title: "Upload", desc: "Drag & drop PDF, JPG, or PNG files.", icon: FileText },
              { step: 2, title: "Analyze", desc: "AI extracts and validates key fields.", icon: BrainCircuit },
              { step: 3, title: "Visualize", desc: "See spending breakdowns instantly.", icon: BarChart3 }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-4 bg-background">
                <div className="h-24 w-24 rounded-full border-4 border-background bg-card shadow-lg flex items-center justify-center relative z-10">
                  <item.icon className="h-10 w-10 text-primary" />
                  <div className="absolute -top-2 -right-2 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-sm">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Trust */}
      <section className="py-20 bg-slate-950 text-white">
        <div className="container text-center space-y-10">
          <h2 className="text-2xl md:text-3xl font-semibold opacity-90">Trusted Technology</h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Mock logos text for simplicity, usually svgs */}
            <div className="flex items-center gap-2 text-xl font-bold"><ShieldCheck className="text-blue-400" /> Azure AI</div>
            <div className="flex items-center gap-2 text-xl font-bold"><CheckCircle className="text-green-400" /> SOC2 Ready</div>
            <div className="flex items-center gap-2 text-xl font-bold"><Layers className="text-purple-400" /> GDPR Compliant</div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 bg-primary/5">
        <div className="container max-w-4xl text-center space-y-4">
          <h2 className="text-4xl font-bold">Ready to modernize your finance stack?</h2>
          <p className="text-xl text-muted-foreground pb-3">Join thousands of businesses saving hours on manual data entry every week.</p>
          <Link to="/upload">
            <Button size="lg" className="rounded-full h-14 px-10 text-xl font-semibold shadow-2xl hover:scale-105 transition-transform">
              Get Started for Free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
