import { Header } from "./Header"
import { Sidebar } from "./Sidebar"
import { motion } from "framer-motion"

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-background relative overflow-x-hidden font-sans text-foreground selection:bg-primary/20">
      <div className="absolute top-0 right-0 p-8">
      </div>

      <Header />

      {/* Floating Toolbar on Left */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      <main className="container mx-auto px-4 md:px-8 pb-12 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  )
}
