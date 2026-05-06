import { useState } from "react";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import {
  Send, Loader2, FileText, Scale, AlertTriangle, CheckCircle2,
  Info, Phone, HelpCircle, Globe, Lightbulb, MapPin, Building2, User,
  MessageSquare,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import ResponseCard from "@/components/ask/ResponseCard";
import ConfidenceBadge from "@/components/ask/ConfidenceBadge";
import PremiumCTAs from "@/components/ask/PremiumCTAs";
import { useAuth } from "@/hooks/useAuth";

const categories = [
  "Criminal Law", "Civil Law", "Property", "Family", "Business",
  "Consumer", "Labour & Employment", "Cyber Law",
];

interface GovernmentPortal {
  name: string;
  url: string;
  description: string;
}

interface LegalResponse {
  summary: string;
  clarifyingQuestions: string[];
  laws: string[];
  explanation: string;
  actions: string[];
  risks: string[];
  lawyerAdvice: string;
  confidenceLevel: "Low" | "Medium" | "High";
  confidenceNote: string;
  jurisdictionNote: string;
  governmentPortals: GovernmentPortal[];
  simplifiedExplanation: string;
}

const AskPage = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Criminal Law");
  const [userType, setUserType] = useState<"Individual" | "Business">("Individual");
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<LegalResponse | null>(null);
  const [showSimple, setShowSimple] = useState(false);
  const [conversationHistory, setConversationHistory] = useState<string[]>([]);
  const [clarifyingAnswers, setClarifyingAnswers] = useState<string[]>([]);
  const [isSubmittingAnswers, setIsSubmittingAnswers] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setResponse(null);
    setShowSimple(false);

    try {
      const followUpContext = conversationHistory.length > 0
        ? conversationHistory.join("\n---\n")
        : undefined;

      const { data, error } = await supabase.functions.invoke("legal-guidance", {
        body: { query, category, userType, followUpContext },
      });

      if (error) throw error;

      if (data?.error) {
        toast({ title: "Error", description: data.error, variant: "destructive" });
      } else {
        setResponse(data as LegalResponse);
        setClarifyingAnswers(
          Array((data as LegalResponse).clarifyingQuestions?.length || 0).fill("")
        );
        setConversationHistory((prev) => [
          ...prev,
          `Q: ${query}\nA: ${data.summary}`,
        ]);

        // Save to history if user is signed in
        if (user) {
          await supabase.from("query_history").insert({
            user_id: user.id,
            question: query,
            category,
            user_type: userType,
            response: data,
          });
        }
      }
    } catch (err: any) {
      console.error("Error:", err);
      toast({
        title: "Something went wrong",
        description: err.message || "Failed to get legal guidance. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleFollowUp = () => {
    setResponse(null);
    setQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmitClarifications = async () => {
    if (!response) return;
    const qa = response.clarifyingQuestions
      .map((q, i) => `Q: ${q}\nA: ${clarifyingAnswers[i]?.trim() || "(no answer)"}`)
      .join("\n\n");
    const hasAny = clarifyingAnswers.some((a) => a?.trim());
    if (!hasAny) {
      toast({
        title: "Please answer at least one question",
        description: "Provide answers so we can refine the guidance.",
      });
      return;
    }

    setIsSubmittingAnswers(true);
    const refinedQuery = `Here are answers to your clarifying questions. Please refine your guidance based on these specifics:\n\n${qa}`;
    const followUpContext = [
      ...conversationHistory,
      `Original question: ${query}`,
    ].join("\n---\n");

    try {
      const { data, error } = await supabase.functions.invoke("legal-guidance", {
        body: { query: refinedQuery, category, userType, followUpContext },
      });
      if (error) throw error;
      if (data?.error) {
        toast({ title: "Error", description: data.error, variant: "destructive" });
      } else {
        setResponse(data as LegalResponse);
        setClarifyingAnswers(
          Array((data as LegalResponse).clarifyingQuestions?.length || 0).fill("")
        );
        setConversationHistory((prev) => [
          ...prev,
          `Clarifications:\n${qa}\nRefined summary: ${data.summary}`,
        ]);
        if (user) {
          await supabase.from("query_history").insert({
            user_id: user.id,
            question: refinedQuery,
            category,
            user_type: userType,
            response: data,
          });
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    } catch (err: any) {
      toast({
        title: "Something went wrong",
        description: err.message || "Failed to refine guidance.",
        variant: "destructive",
      });
    } finally {
      setIsSubmittingAnswers(false);
    }
  };

  return (
    <Layout>
      <SEO
        title="Ask a Legal Question — Free AI Legal Advice India | NyayaGuide"
        description="Ask any legal question and get instant AI-powered guidance based on Indian laws — IPC, BNS, CrPC, property, family, consumer, labour, and cyber law."
        canonical="https://nyayaguide.in/ask"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Is NyayaGuide's legal guidance free?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. NyayaGuide provides free AI-powered legal guidance on Indian laws for both individuals and businesses.",
              },
            },
            {
              "@type": "Question",
              name: "Which Indian laws does NyayaGuide cover?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "NyayaGuide covers IPC, BNS, CrPC, CPC, Hindu Marriage Act, Consumer Protection Act, IT Act, labour laws and more across criminal, civil, property, family, business, consumer and cyber law.",
              },
            },
            {
              "@type": "Question",
              name: "Does AI guidance replace a lawyer?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. NyayaGuide offers structured legal information for awareness. For court representation or formal advice, consult a licensed Indian advocate.",
              },
            },
          ],
        }}
      />
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Ask Your <span className="text-gold-gradient">Legal Question</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Describe your legal issue and our AI will analyze it against Indian laws to provide structured guidance.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5 mb-12">
            {/* User Type Toggle */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2 font-sans">
                I am a
              </label>
              <div className="flex gap-2">
                {(["Individual", "Business"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setUserType(type)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all ${
                      userType === type
                        ? "border-accent bg-accent/10 text-accent-foreground"
                        : "border-input bg-card text-muted-foreground hover:border-accent/40"
                    }`}
                  >
                    {type === "Individual" ? <User className="h-4 w-4" /> : <Building2 className="h-4 w-4" />}
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2 font-sans">
                Legal Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-11 px-4 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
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
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none placeholder:text-muted-foreground/60"
                required
              />
            </div>

            <Button type="submit" variant="hero" size="lg" disabled={isLoading || !query.trim()} className="w-full sm:w-auto">
              {isLoading ? (
                <><Loader2 className="h-5 w-5 animate-spin" /> Analyzing...</>
              ) : (
                <><Send className="h-5 w-5" /> Get Legal Guidance</>
              )}
            </Button>

            {conversationHistory.length > 0 && !isLoading && (
              <span className="text-xs text-muted-foreground ml-3">
                ({conversationHistory.length} previous {conversationHistory.length === 1 ? "query" : "queries"} in context)
              </span>
            )}
          </form>

          {/* Loading */}
          {isLoading && (
            <div className="text-center py-16 animate-fade-in">
              <Loader2 className="h-12 w-12 animate-spin text-accent mx-auto mb-4" />
              <p className="text-muted-foreground font-medium">Analyzing your legal issue against Indian law frameworks...</p>
              <p className="text-sm text-muted-foreground/60 mt-1">This usually takes a few seconds</p>
            </div>
          )}

          {/* Response */}
          {response && !isLoading && (
            <div className="space-y-5 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Scale className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-bold text-foreground">Legal Analysis</h2>
                </div>
                <ConfidenceBadge level={response.confidenceLevel} note={response.confidenceNote} />
              </div>

              {/* Jurisdiction Note */}
              {response.jurisdictionNote && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/50 border border-border text-xs text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
                  <span>{response.jurisdictionNote}</span>
                </div>
              )}

              <ResponseCard icon={FileText} title="Problem Summary">
                <p>{response.summary}</p>
              </ResponseCard>

              {/* Simplified Explanation Toggle */}
              {response.simplifiedExplanation && (
                <div>
                  <button
                    onClick={() => setShowSimple(!showSimple)}
                    className="flex items-center gap-2 text-sm text-accent font-medium hover:underline mb-2"
                  >
                    <Lightbulb className="h-4 w-4" />
                    {showSimple ? "Hide simple explanation" : "Explain in simple language"}
                  </button>
                  {showSimple && (
                    <div className="p-4 rounded-xl border border-accent/20 bg-accent/5 text-sm text-foreground">
                      {response.simplifiedExplanation}
                    </div>
                  )}
                </div>
              )}

              {/* Clarifying Questions */}
              {response.clarifyingQuestions?.length > 0 && (
                <ResponseCard icon={HelpCircle} title="Clarifying Questions" variant="accent">
                  <p className="text-xs mb-3 opacity-70">
                    Answer these to get more precise guidance:
                  </p>
                  <div className="space-y-3">
                    {response.clarifyingQuestions.map((q, i) => (
                      <div key={i} className="space-y-1.5">
                        <div className="flex items-start gap-2 text-foreground">
                          <span className="text-accent font-bold mt-0.5">{i + 1}.</span>
                          <span>{q}</span>
                        </div>
                        <textarea
                          value={clarifyingAnswers[i] || ""}
                          onChange={(e) => {
                            const next = [...clarifyingAnswers];
                            next[i] = e.target.value;
                            setClarifyingAnswers(next);
                          }}
                          placeholder="Your answer..."
                          rows={2}
                          className="w-full px-3 py-2 rounded-lg border border-input bg-card text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none placeholder:text-muted-foreground/60"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="mt-4">
                    <Button
                      variant="hero"
                      size="sm"
                      onClick={handleSubmitClarifications}
                      disabled={isSubmittingAnswers}
                    >
                      {isSubmittingAnswers ? (
                        <><Loader2 className="h-4 w-4 animate-spin" /> Refining...</>
                      ) : (
                        <><Send className="h-4 w-4" /> Submit Answers & Refine</>
                      )}
                    </Button>
                  </div>
                </ResponseCard>
              )}

              <ResponseCard icon={CheckCircle2} title="What You Should Do (Step-by-Step)" variant="success">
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

              <ResponseCard icon={Info} title="Legal Explanation (In Detail)">
                <p>{response.explanation}</p>
              </ResponseCard>

              <ResponseCard icon={Phone} title="When to Contact a Lawyer">
                <p>{response.lawyerAdvice}</p>
              </ResponseCard>

              {/* Government Portals */}
              {response.governmentPortals?.length > 0 && (
                <ResponseCard icon={Globe} title="Helpful Government Portals">
                  <ul className="space-y-2">
                    {response.governmentPortals.map((portal, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Globe className="h-4 w-4 text-blue-500 mt-0.5 shrink-0" />
                        <div>
                          <a
                            href={portal.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent font-medium hover:underline"
                          >
                            {portal.name}
                          </a>
                          <p className="text-xs opacity-70">{portal.description}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ResponseCard>
              )}

              {/* Premium CTAs */}
              <PremiumCTAs />

              {/* Follow-up button */}
              <div className="flex justify-center pt-4">
                <Button variant="hero-outline" size="lg" onClick={handleFollowUp}>
                  <MessageSquare className="h-5 w-5" />
                  Ask Follow-up Question
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default AskPage;
