import { motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: number | string;
  unit?: string;
  status?: "safe" | "warning" | "danger" | "neutral";
  icon: LucideIcon;
  description?: string;
  delay?: number;
}

export function MetricCard({ 
  label, 
  value, 
  unit, 
  status = "neutral", 
  icon: Icon, 
  description,
  delay = 0 
}: MetricCardProps) {
  const statusColors = {
    safe: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    warning: "text-amber-500 bg-amber-500/10 border-amber-500/20",
    danger: "text-rose-500 bg-rose-500/10 border-rose-500/20",
    neutral: "text-primary bg-primary/10 border-primary/20",
  };

  const statusColor = statusColors[status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: delay * 0.1 }}
      className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${statusColor}`}>
          <Icon className="w-6 h-6" />
        </div>
        {status !== "neutral" && (
          <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${statusColor}`}>
            {status}
          </span>
        )}
      </div>
      
      <h3 className="text-muted-foreground font-medium text-sm uppercase tracking-wide mb-1">
        {label}
      </h3>
      
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-display font-bold text-foreground">
          {value}
        </span>
        {unit && (
          <span className="text-muted-foreground font-medium text-sm">
            {unit}
          </span>
        )}
      </div>
      
      {description && (
        <p className="mt-2 text-sm text-muted-foreground leading-snug">
          {description}
        </p>
      )}
    </motion.div>
  );
}
