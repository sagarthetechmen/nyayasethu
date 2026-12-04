import { Button } from "@/components/ui/button";
import { FileText, Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";

const NextStepActions = () => {
  const navigate = useNavigate();

  return (
    <div className="p-5 rounded-xl border border-accent/20 bg-gradient-to-r from-accent/5 to-transparent">
      <p className="text-sm font-semibold text-foreground font-sans mb-1">Continue with your next step</p>
      <p className="text-xs text-muted-foreground mb-3">All NYAYASETU tools are free to use.</p>
      <div className="flex flex-col sm:flex-row gap-2">
        <Button variant="hero" size="sm" onClick={() => navigate("/notice")} className="text-xs">
          <FileText className="h-4 w-4" />
          Generate Legal Notice
        </Button>
        <Button variant="hero-outline" size="sm" onClick={() => navigate("/lawyer")} className="text-xs">
          <Phone className="h-4 w-4" />
          Talk to a Lawyer
        </Button>
      </div>
    </div>
  );
};

export default NextStepActions;