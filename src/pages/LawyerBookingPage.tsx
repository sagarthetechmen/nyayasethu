import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Loader2, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { buildFreeLawyerRequest } from "@/lib/freeLawyerRequest";

const LawyerBookingPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestSubmitted, setRequestSubmitted] = useState(false);
  const [form, setForm] = useState({ phone: "", preferred_time: "", case_summary: "" });

  const handleRequest = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) { navigate("/auth"); return; }
    if (!form.phone.trim() || !form.case_summary.trim()) {
      toast({ title: "Add details", description: "Phone and case summary are required.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from("lawyer_bookings")
        .insert(buildFreeLawyerRequest(user.id, form));
      if (error) throw error;
      setRequestSubmitted(true);
      toast({ title: "Request recorded", description: "No payment was collected." });
    } catch (error) {
      toast({
        title: "Could not submit request",
        description: error instanceof Error ? error.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium mb-3">
              <Phone className="h-3.5 w-3.5" /> Free request
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Talk to a <span className="text-gold-gradient">Lawyer</span>
            </h1>
            <p className="text-muted-foreground">
              Send a request to connect with an advocate. Submitting is free and does not confirm an appointment.
            </p>
          </div>

          {requestSubmitted ? (
            <div className="p-6 rounded-2xl border border-accent/30 bg-accent/5 text-center space-y-4">
              <CheckCircle2 className="h-12 w-12 text-accent mx-auto" />
              <h2 className="text-xl font-bold text-foreground">Request recorded</h2>
              <p className="text-sm text-muted-foreground">
                No payment was collected. This is not a confirmed appointment; a live scheduling service is not connected yet.
              </p>
            </div>
          ) : (
            <form onSubmit={handleRequest} className="space-y-4 p-5 sm:p-6 rounded-2xl border border-border bg-card">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone (with country code) *</label>
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98xxxxxxxx" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Preferred Time</label>
                <Input value={form.preferred_time} onChange={(e) => setForm({ ...form, preferred_time: e.target.value })} placeholder="e.g., Weekday evenings" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Case Summary *</label>
                <Textarea
                  rows={5}
                  value={form.case_summary}
                  onChange={(e) => setForm({ ...form, case_summary: e.target.value })}
                  placeholder="Briefly describe your legal issue so the advocate can prepare."
                  required
                />
              </div>
              <Button type="submit" variant="hero" size="lg" disabled={isSubmitting} className="w-full">
                {isSubmitting ? <><Loader2 className="h-5 w-5 animate-spin" /> Submitting...</> : "Send Free Request"}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Sign in is required to submit. No payment is collected by NYAYASETU; a request is not a confirmed booking.
              </p>
            </form>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default LawyerBookingPage;