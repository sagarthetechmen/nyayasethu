import { LucideIcon } from "lucide-react";

interface ResponseCardProps {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
  variant?: "default" | "warning" | "success" | "info" | "accent";
}

const variantStyles = {
  default: "border-border",
  warning: "border-accent/30 bg-accent/5",
  success: "border-green-500/30 bg-green-50",
  info: "border-blue-500/30 bg-blue-50",
  accent: "border-accent/40 bg-accent/5",
};

const ResponseCard = ({ icon: Icon, title, children, variant = "default" }: ResponseCardProps) => (
  <div className={`p-5 rounded-xl border ${variantStyles[variant]} bg-card`}>
    <div className="flex items-center gap-2 mb-3">
      <Icon className="h-5 w-5 text-accent" />
      <h3 className="font-semibold text-foreground font-sans">{title}</h3>
    </div>
    <div className="text-sm text-muted-foreground leading-relaxed">{children}</div>
  </div>
);

export default ResponseCard;
