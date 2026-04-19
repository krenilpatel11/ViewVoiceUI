import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Construction, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Props {
  title: string
}

export function ComingSoonPage({ title }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6"
    >
      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
        <Construction className="h-10 w-10 text-primary" />
      </div>
      <h1 className="text-4xl font-bold mb-3">{title}</h1>
      <p className="text-muted-foreground text-lg mb-8 max-w-md">
        This page is under construction. We're working hard to bring it to you soon.
      </p>
      <Link to="/">
        <Button variant="outline" className="rounded-full gap-2">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
      </Link>
    </motion.div>
  )
}
