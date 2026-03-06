import { motion } from "framer-motion";
import { Smartphone, BellRing, Settings2, ArrowRight } from "lucide-react";
import { FeatureCard } from "@/components/FeatureCard";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <div className="fixed top-[20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-secondary/20 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />

      <nav className="relative z-50 w-full px-6 py-6 sm:px-8 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="skipsip-logo text-3xl" data-testid="text-logo">
            <span className="skipsip-skip">Skip</span><span className="skipsip-sip">Sip</span>
          </div>
        </div>
        <div className="flex items-center gap-6 text-sm font-semibold">
          <a data-testid="link-features" href="#features" className="text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
            Features
          </a>
          <Link data-testid="link-try-demo" href="/demo" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-br from-primary to-[#b89552] text-primary-foreground font-bold text-sm transition-all duration-200 hover:shadow-[0_0_20px_rgba(212,175,106,0.4)] active:scale-[0.98]">
            Try Demo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center max-w-7xl mx-auto w-full px-6 sm:px-8 lg:px-12 pt-8 pb-24 gap-16 lg:gap-12 relative z-10">
        <div className="flex-1 flex flex-col items-center text-center lg:items-start lg:text-left pt-6 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 border-primary/20"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span data-testid="text-launch-badge" className="text-xs font-bold uppercase tracking-widest text-primary">Coming soon to Davis</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6"
          >
            <div className="skipsip-logo text-7xl sm:text-8xl lg:text-9xl mb-4" data-testid="text-hero-logo">
              <span className="skipsip-skip">Skip</span><span className="skipsip-sip">Sip</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            data-testid="text-hero-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-foreground leading-[1.1] mb-6"
          >
            Skip the Wait.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#F5EDD0] to-primary text-glow">
              Order Your Drink.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-xl font-light"
          >
            Scan a QR code, customize your perfect drink, and get notified the moment it's ready. Never lose your spot on the dance floor again.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Link
              data-testid="link-try-demo-hero"
              href="/demo"
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold bg-gradient-to-br from-primary to-[#b89552] text-primary-foreground hover:shadow-[0_0_20px_rgba(212,175,106,0.4)] active:scale-[0.98] transition-all duration-200 text-lg"
            >
              Try the Interactive Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, type: "spring", stiffness: 100, delay: 0.2 }}
          className="flex-1 flex justify-center w-full relative"
        >
          <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-75 z-0" />

          <Link href="/demo" className="relative z-10 w-full max-w-[320px] lg:max-w-[380px] aspect-[420/860] mx-auto block group cursor-pointer">
            <div className="demo-container-shadow rounded-[40px] overflow-hidden bg-black ring-1 ring-white/10 w-full h-full relative" data-testid="demo-preview">
              <iframe
                src="/demo.html"
                className="w-full h-full border-none bg-black pointer-events-none"
                title="SkipSip Demo Preview"
                tabIndex={-1}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end justify-center pb-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm shadow-lg">
                  Try Demo <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        </motion.div>
      </main>

      <section id="features" className="relative z-10 bg-background/80 backdrop-blur-3xl border-t border-white/5 py-24 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 data-testid="text-features-heading" className="text-3xl md:text-4xl font-black mb-4">The Bar Experience, <span className="text-primary">Evolved.</span></h2>
            <p className="text-muted-foreground text-lg">We're fixing the worst part of going out so you can focus on the best parts.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <FeatureCard
              icon={<Smartphone size={28} strokeWidth={1.5} />}
              title="Scan & Order"
              description="Simply scan any QR code at our partner bars and order right from your phone. No waiting in a cramped line trying to get the bartender's attention."
              delay={0.1}
            />
            <FeatureCard
              icon={<BellRing size={28} strokeWidth={1.5} />}
              title="Get Notified"
              description="Enjoy your time with friends. Your phone will discreetly alert you the exact moment your drink is poured and ready for pickup."
              delay={0.2}
            />
            <FeatureCard
              icon={<Settings2 size={28} strokeWidth={1.5} />}
              title="Customize Freely"
              description="Extra lime? Less ice? Diet mixer? Communicate your order perfectly every single time without shouting over loud music."
              delay={0.3}
            />
          </div>
        </div>
      </section>

      <footer className="relative z-10 py-8 text-center border-t border-white/5 mt-auto">
        <div className="flex items-center justify-center gap-2 mb-2 opacity-50">
          <div className="skipsip-logo text-xl">
            <span className="skipsip-skip">Skip</span><span className="skipsip-sip">Sip</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} SkipSip. All rights reserved.</p>
      </footer>
    </div>
  );
}
