import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

export function Section({ id, title, subtitle, children, className, dark = false }: SectionProps) {
  return (
    <section 
      id={id} 
      className={cn(
        "py-20 md:py-32 relative overflow-hidden",
        dark ? "bg-primary text-white" : "bg-white text-primary",
        className
      )}
    >
      <div className="container mx-auto px-6 relative z-10">
        {(title || subtitle) && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16 max-w-3xl mx-auto"
          >
            {title && (
              <h2 className={cn(
                "text-3xl md:text-5xl font-display mb-6",
                dark ? "text-white" : "text-primary"
              )}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className={cn(
                "text-lg md:text-xl font-light leading-relaxed",
                dark ? "text-gray-300" : "text-gray-600"
              )}>
                {subtitle}
              </p>
            )}
            <div className="w-24 h-1 bg-secondary mx-auto mt-8 rounded-full opacity-80" />
          </motion.div>
        )}
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
