import { Button } from "@/components/ui/button";
import { FileText, Phone, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const PremiumCTAs = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleClick = (feature: string) => {
    toast({
      title: "Coming Soon!",
      description: `${feature} will be available soon. We're working on it!`,
    });
  };

  return (
    <div className="p-5 rounded-xl border border-accent/20 bg-gradient-to-r from-accent/5 to-transparent">
      <p className="text-sm font-semibold text-foreground font-sans mb-3">
        Need more help?
      </p>
      <div className="flex flex-col sm:flex-row gap-2">
        <Button
          variant="hero"
          size="sm"
          onClick={() => navigate("/notice")}
          className="text-xs"
        >
          <FileText className="h-4 w-4" />
          📄 Generate Legal Notice
        </Button>
        <Button
          variant="hero-outline"
          size="sm"
          onClick={() => handleClick("Talk to a Lawyer")}
          className="text-xs"
        >
          <Phone className="h-4 w-4" />
          👨‍⚖️ Talk to a Lawyer
        </Button>
        <Button
          variant="hero-outline"
          size="sm"
          onClick={() => handleClick("Detailed Premium Answer")}
          className="text-xs"
        >
          <Sparkles className="h-4 w-4" />
          🔍 Get Detailed Answer (Premium)
        </Button>
      </div>
    </div>
  );
};

export default PremiumCTAs;
