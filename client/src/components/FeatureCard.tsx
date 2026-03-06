import { ReactNode } from "react";
import { motion } from "framer-motion";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
}

export function FeatureCard({ icon, title, description, delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="
        relative group p-8 rounded-3xl
        glass-card overflow-hidden
        hover:border-primary/30 hover:bg-card/80
        transition-colors duration-500
      "
    >
      {/* Decorative gradient blob that follows hover conceptually */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-[40px] group-hover:bg-primary/20 transition-colors duration-500 pointer-events-none" />
      
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-secondary/80 border border-white/5 flex items-center justify-center mb-6 shadow-inner text-primary group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
          {icon}
        </div>
        
        <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
