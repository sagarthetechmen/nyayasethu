import { Shield, ShieldAlert, ShieldCheck } from "lucide-react";

interface ConfidenceBadgeProps {
  level: "Low" | "Medium" | "High";
  note: string;
}

const config = {
  Low: {
    icon: ShieldAlert,
    bg: "bg-destructive/10 border-destructive/30 text-destructive",
    label: "Low Confidence",
  },
  Medium: {
    icon: Shield,
    bg: "bg-accent/10 border-accent/30 text-accent-foreground",
    label: "Medium Confidence",
  },
  High: {
    icon: ShieldCheck,
    bg: "bg-green-500/10 border-green-500/30 text-green-700",
    label: "High Confidence",
  },
};

const ConfidenceBadge = ({ level, note }: ConfidenceBadgeProps) => {
  const { icon: Icon, bg, label } = config[level];
  return (
    <div className={`flex items-start gap-3 p-4 rounded-xl border ${bg}`}>
      <Icon className="h-5 w-5 mt-0.5 shrink-0" />
      <div>
        <span className="font-semibold text-sm font-sans">{label}</span>
        <p className="text-xs mt-1 opacity-80">{note}</p>
      </div>
    </div>
  );
};

export default ConfidenceBadge;
