import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Check, FileText, Phone, Sparkles } from "lucide-react";
import { useRazorpay, usePremiumStatus, ProductSku } from "@/hooks/useRazorpay";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

interface Plan {
  sku: ProductSku;
  name: string;
  price: string;
  tagline: string;
  icon: any;
  features: string[];
  cta: string;
  highlight?: boolean;
}

const plans: Plan[] = [
  {
    sku: "notice_pdf",
    name: "Legal Notice PDF",
    price: "₹99",
    tagline: "One-time per notice",
    icon: FileText,
    features: [
      "Professionally drafted legal notice",
      "Indian legal format & conventions",
      "Download as printable PDF",
      "Copy to clipboard",
    ],
    cta: "Generate & Unlock",
  },
  {
    sku: "premium_30d",
    name: "Premium AI",
    price: "₹199",
    tagline: "30 days unlimited",
    icon: Sparkles,
    features: [
      "Unlimited AI legal queries",
      "Deeper case-law analysis",
      "Higher-confidence answers",
      "Extended history retention",
      "Priority response speed",
    ],
    cta: "Upgrade to Premium",
    highlight: true,
  },
  {
    sku: "lawyer_booking",
    name: "Talk to a Lawyer",
    price: "₹499",
    tagline: "One-time consultation",
    icon: Phone,
    features: [
      "Connect with a verified advocate",
      "Discuss your case privately",
      "Get jurisdiction-specific advice",
      "Schedule via secure portal",
    ],
    cta: "Book Consultation",
  },
];

const PricingPage = () => {
  const { pay, loading } = useRazorpay();
  const { isPremium, expiresAt, refresh } = usePremiumStatus();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { refresh(); }, [refresh]);

  const handleBuy = (sku: ProductSku) => {
    if (!user) { navigate("/auth"); return; }
    if (sku === "notice_pdf") { navigate("/notice"); return; }
    if (sku === "lawyer_booking") { navigate("/lawyer"); return; }
    pay({ sku, onSuccess: () => refresh() });
  };

  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-5xl font-bold text-foreground mb-4">
              Simple <span className="text-gold-gradient">Pricing</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Pay only for what you need. Secure payments powered by Razorpay. No hidden fees.
            </p>
            {isPremium && expiresAt && (
              <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium">
                <Sparkles className="h-4 w-4" /> Premium active until {new Date(expiresAt).toLocaleDateString()}
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((p) => {
              const Icon = p.icon;
              const isPremiumCard = p.sku === "premium_30d";
              return (
                <div
                  key={p.sku}
                  className={`relative p-6 rounded-2xl border bg-card flex flex-col ${
                    p.highlight ? "border-accent shadow-lg shadow-accent/10" : "border-border"
                  }`}
                >
                  {p.highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold">
                      Most Popular
                    </span>
                  )}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-accent/10">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground">{p.name}</h3>
                  </div>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-foreground">{p.price}</span>
                    <span className="text-sm text-muted-foreground ml-2">{p.tagline}</span>
                  </div>
                  <ul className="space-y-2 mb-6 flex-1">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={p.highlight ? "hero" : "hero-outline"}
                    onClick={() => handleBuy(p.sku)}
                    disabled={loading || (isPremiumCard && isPremium)}
                  >
                    {isPremiumCard && isPremium ? "Already Active" : p.cta}
                  </Button>
                </div>
              );
            })}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-10 max-w-xl mx-auto">
            All payments are securely processed by Razorpay. NyayaGuide is not a law firm; AI outputs are informational drafts and should be reviewed by a qualified advocate.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default PricingPage;