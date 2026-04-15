import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Send,
  Loader2,
  FileText,
  Scale,
  AlertTriangle,
  CheckCircle2,
  Info,
  Phone,
} from "lucide-react";

const categories = [
  "Criminal Law",
  "Civil Law",
  "Property",
  "Family",
  "Business",
  "Consumer",
  "Labour & Employment",
  "Cyber Law",
];

interface LegalResponse {
  summary: string;
  laws: string[];
  explanation: string;
  actions: string[];
  risks: string[];
  lawyerAdvice: string;
}

// Mock AI response for MVP demo
const getMockResponse = (query: string, category: string): LegalResponse => ({
  summary: `Based on your query regarding "${query.slice(0, 60)}..." under ${category}, here is a structured legal analysis.`,
  laws: [
    "Indian Penal Code (IPC), 1860 — relevant sections based on the nature of the issue",
    "Code of Criminal Procedure (CrPC), 1973 — procedural requirements",
    "The Constitution of India — Fundamental Rights under Part III",
    `Specific ${category} statutes and amendments applicable to your case`,
  ],
  explanation:
    "Your situation involves multiple legal considerations under Indian law. The applicable statutes provide specific rights and remedies. The first step is understanding the jurisdictional aspects and limitation periods that may apply. Indian courts have established precedents in similar matters that could be relevant to your case.",
  actions: [
    "Document all relevant evidence, communications, and transactions",
    "File a formal complaint with the appropriate authority within the limitation period",
    "Send a legal notice to the concerned party via registered post",
    "Consider mediation or alternative dispute resolution before litigation",
    "Consult with a qualified advocate specializing in this area of law",
  ],
  risks: [
    "Delay in action may result in the expiry of the limitation period",
    "Insufficient documentation may weaken your legal position",
    "Verbal agreements without witnesses may be difficult to enforce",
    "Court proceedings can be lengthy and may involve significant costs",
  ],
  lawyerAdvice:
    "Given the complexity of your situation, it is strongly recommended to consult a qualified lawyer who specializes in " +
    category +
    ". They can provide personalized advice, represent you in legal proceedings, and ensure your rights are fully protected under Indian law.",
});

const ResponseCard = ({
  icon: Icon,
  title,
  children,
  variant = "default",
}: {
  icon: typeof FileText;
  title: string;
  children: React.ReactNode;
  variant?: "default" | "warning" | "success" | "info";
}) => {
  const variantStyles = {
    default: "border-border",
    warning: "border-accent/30 bg-accent/5",
    success: "border-green-500/30 bg-green-50",
    info: "border-blue-500/30 bg-blue-50",
  };

  return (
    <div className={`p-5 rounded-xl border ${variantStyles[variant]} bg-card`}>
      <div className="flex items-center gap-2 mb-3">
        <Icon className="h-5 w-5 text-accent" />
        <h3 className="font-semibold text-foreground font-sans">{title}</h3>
      </div>
      <div className="text-sm text-muted-foreground leading-relaxed">{children}</div>
    </div>
  );
};

const AskPage = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Criminal Law");
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<LegalResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResponse(null);

    // Simulate AI processing delay
    await new Promise((r) => setTimeout(r, 2000));
    setResponse(getMockResponse(query, category));
    setIsLoading(false);
  };

  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Ask Your <span className="text-gold-gradient">Legal Question</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Describe your legal issue below and our AI will analyze it against Indian laws to provide structured guidance.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 mb-12">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2 font-sans">
                Select Legal Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-11 px-4 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2 font-sans">
                Describe Your Legal Issue
              </label>
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g., My landlord is refusing to return my security deposit after I vacated the flat. The lease agreement has ended and I have all receipts..."
                rows={6}
                className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none placeholder:text-muted-foreground/60"
                required
              />
            </div>

            <Button
              type="submit"
              variant="hero"
              size="lg"
              disabled={isLoading || !query.trim()}
              className="w-full sm:w-auto"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  Get Legal Guidance
                </>
              )}
            </Button>
          </form>

          {/* Loading state */}
          {isLoading && (
            <div className="text-center py-16 animate-fade-in">
              <Loader2 className="h-12 w-12 animate-spin text-accent mx-auto mb-4" />
              <p className="text-muted-foreground font-medium">Analyzing your query against Indian legal frameworks...</p>
              <p className="text-sm text-muted-foreground/60 mt-1">This usually takes a few seconds</p>
            </div>
          )}

          {/* Response */}
          {response && !isLoading && (
            <div className="space-y-5 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center gap-2 mb-2">
                <Scale className="h-5 w-5 text-accent" />
                <h2 className="text-xl font-bold text-foreground">Legal Analysis</h2>
              </div>

              <ResponseCard icon={FileText} title="Problem Summary">
                <p>{response.summary}</p>
              </ResponseCard>

              <ResponseCard icon={Scale} title="Applicable Laws (India)" variant="info">
                <ul className="space-y-1.5">
                  {response.laws.map((l, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-accent mt-0.5">§</span>
                      {l}
                    </li>
                  ))}
                </ul>
              </ResponseCard>

              <ResponseCard icon={Info} title="Legal Explanation">
                <p>{response.explanation}</p>
              </ResponseCard>

              <ResponseCard icon={CheckCircle2} title="Recommended Actions" variant="success">
                <ul className="space-y-1.5">
                  {response.actions.map((a, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 shrink-0" />
                      {a}
                    </li>
                  ))}
                </ul>
              </ResponseCard>

              <ResponseCard icon={AlertTriangle} title="Risks & Warnings" variant="warning">
                <ul className="space-y-1.5">
                  {response.risks.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                      {r}
                    </li>
                  ))}
                </ul>
              </ResponseCard>

              <ResponseCard icon={Phone} title="When to Contact a Lawyer">
                <p>{response.lawyerAdvice}</p>
                <Button variant="hero" size="default" className="mt-4">
                  <Phone className="h-4 w-4" />
                  Talk to a Lawyer (Coming Soon)
                </Button>
              </ResponseCard>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default AskPage;
