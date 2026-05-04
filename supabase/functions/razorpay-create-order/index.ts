import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const PRODUCTS: Record<string, { amount: number; name: string }> = {
  notice_pdf: { amount: 9900, name: "Legal Notice PDF Download" },
  premium_30d: { amount: 19900, name: "Premium AI (30 days)" },
  lawyer_booking: { amount: 49900, name: "Talk to a Lawyer Booking" },
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseAnon = Deno.env.get("SUPABASE_ANON_KEY")!;
    const supabaseService = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const userClient = createClient(supabaseUrl, supabaseAnon, {
      global: { headers: { Authorization: authHeader } },
    });
    const { data: userData, error: userErr } = await userClient.auth.getUser();
    if (userErr || !userData.user) {
      return new Response(JSON.stringify({ error: "Invalid user" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const user = userData.user;

    const body = await req.json();
    const sku = String(body.product_sku || "");
    const product = PRODUCTS[sku];
    if (!product) {
      return new Response(JSON.stringify({ error: "Invalid product" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const metadata = body.metadata ?? {};

    const keyId = Deno.env.get("RAZORPAY_KEY_ID");
    const keySecret = Deno.env.get("RAZORPAY_KEY_SECRET");
    if (!keyId || !keySecret) {
      return new Response(JSON.stringify({ error: "Razorpay not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET secrets." }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Create Razorpay order
    const auth = btoa(`${keyId}:${keySecret}`);
    const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Basic ${auth}` },
      body: JSON.stringify({
        amount: product.amount,
        currency: "INR",
        receipt: `r_${user.id.slice(0, 8)}_${Date.now()}`,
        notes: { sku, user_id: user.id },
      }),
    });
    const rzpData = await rzpRes.json();
    if (!rzpRes.ok) {
      console.error("Razorpay order error", rzpData);
      return new Response(JSON.stringify({ error: rzpData?.error?.description || "Razorpay order failed" }), {
        status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Persist payment row with service role
    const adminClient = createClient(supabaseUrl, supabaseService);
    const { error: insErr } = await adminClient.from("payments").insert({
      user_id: user.id,
      product_sku: sku,
      amount: product.amount,
      currency: "INR",
      status: "created",
      razorpay_order_id: rzpData.id,
      metadata,
    });
    if (insErr) {
      console.error("Payment insert error", insErr);
      return new Response(JSON.stringify({ error: "DB insert failed" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({
      order_id: rzpData.id,
      amount: product.amount,
      currency: "INR",
      key_id: keyId,
      product_name: product.name,
      user_email: user.email,
    }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});