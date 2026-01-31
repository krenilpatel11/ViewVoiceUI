import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { FileText, BrainCircuit, ShieldCheck, BarChart3, FileJson, ArrowRight, Download, Info } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      id: 1,
      title: "Upload & Ingest",
      desc: "Simply drag and drop your invoice. We support PDF, JPEG, and PNG formats up to 10MB.",
      icon: FileText,
      color: "bg-blue-100 text-blue-600",
      content: (
        <div className="border border-dashed border-gray-300 rounded-lg p-6 bg-gray-50 flex flex-col items-center">
          <FileText className="h-8 w-8 text-gray-400 mb-2" />
          <div className="text-xs text-gray-500">invoice_2024.pdf</div>
        </div>
      )
    },
    {
      id: 2,
      title: "AI Extraction",
      desc: "Our model identifies key fields like Token, Date, and Line table data.",
      icon: BrainCircuit,
      color: "bg-purple-100 text-purple-600",
      content: (
        <div className="bg-slate-900 rounded-lg p-4 font-mono text-xs text-green-400 shadow-xl overflow-hidden w-full max-w-[280px]">
          <div className="flex gap-1.5 mb-3">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
          </div>
          <div>{`{`}</div>
          <div className="pl-4"><span className="text-blue-300">"vendor"</span>: "Amazon",</div>
          <div className="pl-4"><span className="text-blue-300">"total"</span>: 245.00,</div>
          <div className="pl-4"><span className="text-blue-300">"date"</span>: "2023-11-15"</div>
          <div>{`}`}</div>
        </div>
      )
    },
    {
      id: 3,
      title: "Normalization & Validation",
      desc: "Data is standardized into a common schema. Currency conversion and tax validation happens here.",
      icon: ShieldCheck,
      color: "bg-amber-100 text-amber-600",
      content: (
        <div className="flex flex-col gap-2 w-full max-w-[240px]">
          <div className="flex justify-between items-center bg-white border p-2 rounded shadow-sm">
            <span className="text-xs font-semibold">Validation</span>
            <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Pass</span>
          </div>
          <div className="flex justify-between items-center bg-white border p-2 rounded shadow-sm opacity-50">
            <span className="text-xs font-semibold">Tax Check</span>
            <span className="text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">Pending</span>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "Insights & Analytics",
      desc: "The processed data feeds into your dashboard for real-time spend analysis.",
      icon: BarChart3,
      color: "bg-pink-100 text-pink-600",
      content: (
        <div className="w-full h-24 bg-white border rounded-lg p-2 flex items-end gap-1">
          <div className="w-1/5 h-[40%] bg-primary/20 rounded-t" />
          <div className="w-1/5 h-[60%] bg-primary/40 rounded-t" />
          <div className="w-1/5 h-[80%] bg-primary/60 rounded-t" />
          <div className="w-1/5 h-[50%] bg-primary/30 rounded-t" />
          <div className="w-1/5 h-[70%] bg-primary rounded-t" />
        </div>
      )
    },
    {
      id: 5,
      title: "Export & Sync",
      desc: "Export to CSV or sync directly with accounting software.",
      icon: Download,
      color: "bg-teal-100 text-teal-600",
      content: (
        <div className="flex gap-3">
          <div className="flex flex-col items-center gap-1">
            <div className="h-10 w-10 bg-green-50 rounded flex items-center justify-center border border-green-200">
              <FileJson className="h-5 w-5 text-green-600" />
            </div>
            <span className="text-[10px]">JSON</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="h-10 w-10 bg-orange-50 rounded flex items-center justify-center border border-orange-200">
              <FileText className="h-5 w-5 text-orange-600" />
            </div>
            <span className="text-[10px]">CSV</span>
          </div>
        </div>
      )
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-20 text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold">How ViewVoice Works</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto px-4">From messy PDF to actionable insights in 5 simple steps.</p>
      </section>

      {/* Timeline Section */}
      <div className="container max-w-4xl pb-32 relative">
        {/* Vertical Line */}
        <div className="absolute left-[28px] md:left-1/2 top-0 bottom-32 w-0.5 bg-gradient-to-b from-primary/20 via-primary/50 to-primary/20 md:-translate-x-1/2" />

        <TooltipProvider>
          <div className="space-y-16 md:space-y-24">
            {steps.map((step, index) => (
              <TimelineStep key={step.id} step={step} index={index} />
            ))}
          </div>
        </TooltipProvider>
      </div>

      {/* CTA Footer */}
      <section className="py-20 bg-muted/30 border-t">
        <div className="container text-center space-y-6">
          <h2 className="text-3xl font-bold">Ready to see it in action?</h2>
          <p className="text-muted-foreground">Try uploading your first invoice today.</p>
          <Link to="/upload">
            <Button size="lg" className="rounded-full px-8 gap-2">
              Try with your invoice <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}

function TimelineStep({ step, index }: { step: any, index: number }) {
  const isEven = index % 2 === 0
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-24 ${isEven ? 'md:flex-row-reverse' : ''}`}
    >
      {/* Content Side */}
      <div className={`flex-1 w-full pl-20 md:pl-0 ${isEven ? 'md:text-left' : 'md:text-right'}`}>
        <h3 className="text-2xl font-bold mb-2 flex items-center md:inline-flex gap-2">
          {step.title}
          <Tooltip>
            <TooltipTrigger>
              <Info className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors cursor-help" />
            </TooltipTrigger>
            <TooltipContent>
              <p className="max-w-xs">{step.desc}</p>
            </TooltipContent>
          </Tooltip>
        </h3>
        <p className="text-muted-foreground hidden md:block">{step.desc}</p>
      </div>

      {/* Center Node */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center z-10">
        <div className={`h-14 w-14 rounded-full border-4 border-background shadow-lg flex items-center justify-center ${step.color} bg-white transition-transform hover:scale-110`}>
          <step.icon className="h-6 w-6" />
        </div>
      </div>

      {/* Visual Side */}
      <Card className={`flex-1 w-full ml-20 md:ml-0 overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow bg-white/50 backdrop-blur-sm ${isEven ? 'md:mr-auto' : 'md:ml-auto'}`}>
        <CardContent className="p-6 flex items-center justify-center min-h-[160px]">
          {step.content}
        </CardContent>
      </Card>
    </motion.div>
  )
}
