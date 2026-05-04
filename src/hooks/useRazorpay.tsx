import { useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

const RAZORPAY_SCRIPT = "https://checkout.razorpay.com/v1/checkout.js";

const loadRazorpay = (): Promise<boolean> =>
  new Promise((resolve) => {
    if ((window as any).Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = RAZORPAY_SCRIPT;
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });

export type ProductSku = "notice_pdf" | "premium_30d" | "lawyer_booking";

interface PayOpts {
  sku: ProductSku;
  metadata?: Record<string, any>;
  onSuccess?: (paymentId: string) => void;
}

export const useRazorpay = () => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

  const pay = useCallback(async ({ sku, metadata, onSuccess }: PayOpts) => {
    if (!user) {
      toast({ title: "Please sign in", description: "You need an account to make a payment." });
      navigate("/auth");
      return;
    }
    setLoading(true);
    try {
      const ok = await loadRazorpay();
      if (!ok) throw new Error("Failed to load Razorpay");

      const { data, error } = await supabase.functions.invoke("razorpay-create-order", {
        body: { product_sku: sku, metadata: metadata ?? {} },
      });
      if (error || data?.error) throw new Error(data?.error || error?.message || "Order failed");

      const rzp = new (window as any).Razorpay({
        key: data.key_id,
        amount: data.amount,
        currency: data.currency,
        name: "NyayaGuide",
        description: data.product_name,
        order_id: data.order_id,
        prefill: { email: data.user_email },
        theme: { color: "#D4AF37" },
        handler: async (resp: any) => {
          const verify = await supabase.functions.invoke("razorpay-verify-payment", {
            body: {
              razorpay_order_id: resp.razorpay_order_id,
              razorpay_payment_id: resp.razorpay_payment_id,
              razorpay_signature: resp.razorpay_signature,
            },
          });
          if (verify.error || verify.data?.error) {
            toast({ title: "Verification failed", description: verify.data?.error || verify.error?.message, variant: "destructive" });
            return;
          }
          toast({ title: "Payment successful! 🎉", description: "Your purchase is unlocked." });
          onSuccess?.(verify.data.payment_id);
        },
        modal: {
          ondismiss: () => setLoading(false),
        },
      });
      rzp.on("payment.failed", (resp: any) => {
        toast({ title: "Payment failed", description: resp.error?.description || "Try again.", variant: "destructive" });
      });
      rzp.open();
    } catch (err: any) {
      toast({ title: "Payment error", description: err.message || "Try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [user, toast, navigate]);

  return { pay, loading };
};

export const usePremiumStatus = () => {
  const { user } = useAuth();
  const [isPremium, setIsPremium] = useState(false);
  const [expiresAt, setExpiresAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!user) { setIsPremium(false); setLoading(false); return; }
    const { data } = await supabase
      .from("premium_access")
      .select("expires_at")
      .eq("user_id", user.id)
      .maybeSingle();
    if (data && new Date(data.expires_at) > new Date()) {
      setIsPremium(true);
      setExpiresAt(data.expires_at);
    } else {
      setIsPremium(false);
      setExpiresAt(null);
    }
    setLoading(false);
  }, [user]);

  return { isPremium, expiresAt, loading, refresh };
};