import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Loader2, ExternalLink, CheckCircle2 } from "lucide-react";
import { useRazorpay } from "@/hooks/useRazorpay";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

// Replace with your real scheduling URL when ready
const SCHEDULER_URL = "https://calendly.com/your-link";

const LawyerBookingPage = () => {
  const { pay, loading } = useRazorpay();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [paid, setPaid] = useState(false);
  const [form, setForm] = useState({ phone: "", preferred_time: "", case_summary: "" });

  useEffect(() => {
    if (!user) return;
    // Check if user already has a paid booking
    (async () => {
      const { data } = await supabase
        .from("payments")
        .select("id")
        .eq("user_id", user.id)
        .eq("product_sku", "lawyer_booking")
        .eq("status", "paid")
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();
      if (data) setPaid(true);
    })();
  }, [user]);

  const handlePay = () => {
    if (!user) { navigate("/auth"); return; }
    if (!form.phone || !form.case_summary) {
      toast({ title: "Add details", description: "Phone and case summary are required.", variant: "destructive" });
      return;
    }
    pay({
      sku: "lawyer_booking",
      metadata: { ...form },
      onSuccess: async (paymentId) => {
        await supabase.from("lawyer_bookings").insert({
          user_id: user.id,
          payment_id: paymentId,
          phone: form.phone,
          preferred_time: form.preferred_time,
          case_summary: form.case_summary,
          status: "pending",
        });
        setPaid(true);
      },
    });
  };

  return (
    <Layout>
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium mb-3">
              <Phone className="h-3.5 w-3.5" /> Verified Advocates
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Talk to a <span className="text-gold-gradient">Lawyer</span>
            </h1>
            <p className="text-muted-foreground">
              ₹499 one-time consultation. Pay securely, then schedule a private call with a qualified advocate.
            </p>
          </div>

          {paid ? (
            <div className="p-6 rounded-2xl border border-accent/30 bg-accent/5 text-center space-y-4">
              <CheckCircle2 className="h-12 w-12 text-accent mx-auto" />
              <h2 className="text-xl font-bold text-foreground">Payment Confirmed</h2>
              <p className="text-sm text-muted-foreground">Schedule your consultation using the secure portal below.</p>
              <a href={SCHEDULER_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="hero" size="lg">
                  <ExternalLink className="h-4 w-4" /> Open Scheduler
                </Button>
              </a>
            </div>
          ) : (
            <div className="space-y-4 p-5 sm:p-6 rounded-2xl border border-border bg-card">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Phone (with country code) *</label>
                <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98xxxxxxxx" />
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
                />
              </div>
              <Button variant="hero" size="lg" onClick={handlePay} disabled={loading} className="w-full">
                {loading ? <><Loader2 className="h-5 w-5 animate-spin" /> Processing...</> : <>Pay ₹499 & Book</>}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Secure payment via Razorpay. After payment you'll be redirected to the scheduling portal.
              </p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default LawyerBookingPage;