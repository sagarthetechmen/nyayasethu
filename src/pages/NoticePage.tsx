import { useState } from "react";
import { jsPDF } from "jspdf";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  FileText, Loader2, Download, Sparkles, Copy, RotateCcw, AlertTriangle,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const letterTypes = [
  "Payment Reminder Letters",
  "Complaint Letters",
  "Request Letters",
  "Response Letters",
  "Employment-related Communication",
  "Rental and Property Communication",
  "Consumer Grievance Letters",
  "General Formal Letters",
];

const disclaimer =
  "Disclaimer: NYAYASETU is an AI-powered formal letter drafting assistant for informational and communication purposes only. It does not provide legal advice, legal representation, or professional legal services. Generated letters are drafts and are not official legal notices or guaranteed to be legally valid or enforceable. Users should independently verify the content and consult a qualified legal professional when necessary.";

const NoticePage = () => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [letterText, setLetterText] = useState("");
  const [requestMessage, setRequestMessage] = useState("");

  const [form, setForm] = useState({
    letterType: letterTypes[0],
    senderName: "",
    senderAddress: "",
    recipientName: "",
    recipientAddress: "",
    subject: "",
    purpose: "",
    description: "",
  });

  const update = (k: keyof typeof form, v: string | number) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const generateLetter = async () => {
    if (
      !form.senderName.trim() ||
      !form.recipientName.trim() ||
      !form.subject.trim() ||
      !form.purpose.trim() ||
      !form.description.trim()
    ) {
      toast({ title: "Missing details", description: "Please complete all required fields.", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    setRequestMessage("");
    try {
      const { data, error } = await supabase.functions.invoke("generate-notice", { body: form });
      if (error) throw error;
      if (data?.error) {
        setLetterText("");
        setRequestMessage(data.error);
      } else {
        setLetterText(data.letterText);
        requestAnimationFrame(() => {
          document.getElementById("letter-preview")?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    } catch {
      toast({
        title: "Could not create the letter",
        description: "Your details are still here. Please try again shortly.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    void generateLetter();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`AI-Generated Draft\n\n${letterText}`);
      toast({ title: "Copied", description: "The draft letter was copied." });
    } catch {
      toast({ title: "Could not copy", description: "Please select and copy the draft text manually.", variant: "destructive" });
    }
  };

  const handleDownloadPdf = () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 56;
    const maxWidth = pageWidth - margin * 2;

    doc.setFont("times", "bold");
    doc.setFontSize(9);
    doc.setTextColor(130, 103, 42);
    doc.text("AI-GENERATED DRAFT", pageWidth / 2, margin, { align: "center" });
    doc.setFontSize(16);
    doc.setTextColor(30, 40, 55);
    doc.text("FORMAL LETTER", pageWidth / 2, margin + 25, { align: "center" });

    doc.setFont("times", "normal");
    doc.setFontSize(11);
    const lines = doc.splitTextToSize(letterText, maxWidth);

    let y = margin + 55;
    const lineHeight = 15;
    for (const line of lines) {
      if (y > pageHeight - margin) {
        doc.addPage();
        y = margin;
      }
      doc.text(line, margin, y);
      y += lineHeight;
    }

    doc.setFontSize(9);
    const disclaimerLines = doc.splitTextToSize(disclaimer, maxWidth);
    const disclaimerHeight = 20 + disclaimerLines.length * 12;
    if (y + disclaimerHeight > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
    y += 14;
    doc.setDrawColor(210, 210, 210);
    doc.line(margin, y, pageWidth - margin, y);
    y += 16;
    doc.setFont("times", "bold");
    doc.setTextColor(85, 85, 85);
    doc.text("DISCLAIMER", margin, y);
    y += 13;
    doc.setFont("times", "normal");
    doc.setFontSize(9);
    doc.text(disclaimerLines, margin, y, { lineHeightFactor: 1.25 });

    const safeName = form.letterType.replace(/[^a-z0-9]+/gi, "_").toLowerCase();
    doc.save(`formal_letter_${safeName}.pdf`);
  };

  const handleReset = () => {
    setLetterText("");
    setRequestMessage("");
    setForm({
      letterType: letterTypes[0],
      senderName: "",
      senderAddress: "",
      recipientName: "",
      recipientAddress: "",
      subject: "",
      purpose: "",
      description: "",
    });
  };

  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium mb-3">
              <Sparkles className="h-3.5 w-3.5" /> AI-Powered Writing Assistant
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              AI <span className="text-gold-gradient">Formal Letter Generator</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Create a clear, professional communication draft for everyday personal and business needs.
            </p>
          </div>

          <form onSubmit={handleGenerate} className="space-y-5 mb-10 p-5 sm:p-6 rounded-2xl border border-border bg-card">
            <div className="flex items-start gap-3 p-4 rounded-lg border border-accent/30 bg-accent/5 text-xs sm:text-sm text-muted-foreground leading-relaxed" role="note">
              <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
              <span>{disclaimer}</span>
            </div>

            <div>
              <label htmlFor="letter-type" className="block text-sm font-medium text-foreground mb-2">Type of Letter *</label>
              <select
                id="letter-type"
                value={form.letterType}
                onChange={(e) => update("letterType", e.target.value)}
                className="w-full h-11 px-4 rounded-lg border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {letterTypes.map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="sender-name" className="block text-sm font-medium text-foreground mb-2">Your Name *</label>
                <Input id="sender-name" value={form.senderName} onChange={(e) => update("senderName", e.target.value)} placeholder="Your full name" required />
              </div>
              <div>
                <label htmlFor="sender-address" className="block text-sm font-medium text-foreground mb-2">Your Address (optional)</label>
                <Input id="sender-address" value={form.senderAddress} onChange={(e) => update("senderAddress", e.target.value)} placeholder="City, State" />
              </div>
              <div>
                <label htmlFor="recipient-name" className="block text-sm font-medium text-foreground mb-2">Recipient Name *</label>
                <Input id="recipient-name" value={form.recipientName} onChange={(e) => update("recipientName", e.target.value)} placeholder="Person or organisation" required />
              </div>
              <div>
                <label htmlFor="recipient-address" className="block text-sm font-medium text-foreground mb-2">Recipient Address (optional)</label>
                <Input id="recipient-address" value={form.recipientAddress} onChange={(e) => update("recipientAddress", e.target.value)} placeholder="City, State" />
              </div>
            </div>

            <div>
              <label htmlFor="letter-subject" className="block text-sm font-medium text-foreground mb-2">Subject *</label>
              <Input id="letter-subject" value={form.subject} onChange={(e) => update("subject", e.target.value)} placeholder="A short subject for your letter" required />
            </div>

            <div>
              <label htmlFor="letter-purpose" className="block text-sm font-medium text-foreground mb-2">Purpose of the Letter *</label>
              <Input id="letter-purpose" value={form.purpose} onChange={(e) => update("purpose", e.target.value)} placeholder="What would you like this letter to communicate?" required />
            </div>

            <div>
              <label htmlFor="letter-description" className="block text-sm font-medium text-foreground mb-2">Details to Include *</label>
              <Textarea
                id="letter-description"
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                rows={6}
                placeholder="Share the relevant details, dates, and what you would like the reader to do. Avoid including information you do not want processed."
                required
              />
            </div>

            {requestMessage && (
              <div className="p-4 rounded-lg border border-accent/30 bg-accent/5 text-sm text-foreground leading-relaxed" role="alert">
                {requestMessage}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button type="submit" variant="hero" size="lg" disabled={isLoading} className="sm:w-auto">
                {isLoading ? <><Loader2 className="h-5 w-5 animate-spin" /> Drafting...</> : <><FileText className="h-5 w-5" /> Generate Letter</>}
              </Button>
            </div>
          </form>

          {isLoading && (
            <div className="text-center py-16 animate-fade-in">
              <Loader2 className="h-12 w-12 animate-spin text-accent mx-auto mb-4" />
              <p className="text-muted-foreground font-medium">Preparing your letter draft...</p>
              <p className="text-sm text-muted-foreground/60 mt-1">Organising the details you provided</p>
            </div>
          )}

          {letterText && !isLoading && (
            <div id="letter-preview" className="space-y-4 animate-fade-up scroll-mt-24">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                  <FileText className="h-5 w-5 text-accent" /> Letter Preview
                </h2>
                <div className="flex flex-wrap gap-2">
                  <Button variant="hero-outline" size="sm" onClick={handleCopy}>
                    <Copy className="h-4 w-4" /> Copy
                  </Button>
                  <Button variant="hero" size="sm" onClick={handleDownloadPdf}>
                    <Download className="h-4 w-4" />
                    Download PDF
                  </Button>
                  <Button variant="hero-outline" size="sm" onClick={() => void generateLetter()} disabled={isLoading}>
                    <RotateCcw className="h-4 w-4" /> Regenerate
                  </Button>
                  <Button variant="ghost" size="sm" onClick={handleReset}>
                    Start Over
                  </Button>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm">
                <div className="border-b border-border bg-secondary/60 px-5 py-3 text-center text-xs font-semibold tracking-widest text-accent">
                  AI-GENERATED DRAFT
                </div>
                <div className="p-6 sm:p-8 text-gray-900 font-serif text-sm leading-relaxed whitespace-pre-wrap">
                  {letterText}
                </div>
              </div>

              <div className="flex items-start gap-2 p-4 rounded-lg border border-accent/30 bg-accent/5 text-xs text-muted-foreground">
                <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
                <span>{disclaimer}</span>
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default NoticePage;