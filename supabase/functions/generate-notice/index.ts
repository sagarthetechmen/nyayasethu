import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are an expert Indian legal drafting assistant. You draft formal, professional legal notices that comply with Indian legal conventions.

DRAFTING RULES:
- Use formal legal tone and conventional Indian legal notice formatting
- Reference relevant Indian statutes (Acts only — avoid specific section numbers unless certain)
- Use cautious phrasing ("you are hereby called upon", "failing which", "without prejudice")
- Include a clear demand and a reasonable response period (usually 15 or 30 days)
- Mention legal consequences of non-compliance generally
- Keep it factual — do not invent facts not provided by the user
- The notice should read as if drafted by/on behalf of the sender (not by a lawyer unless the user provides advocate details)
- Use plain English suitable for India
- Output ONLY the notice body content — no markdown, no preamble, no commentary`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const {
      noticeType,
      senderName,
      senderAddress,
      recipientName,
      recipientAddress,
      facts,
      demand,
      responseDays,
    } = await req.json();

    if (!senderName || !recipientName || !facts || !demand) {
      return new Response(
        JSON.stringify({ error: "Please fill in all required fields." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const userMessage = `Draft a formal legal notice with the following details:

Notice Type: ${noticeType || "General Legal Notice"}

Sender (From):
Name: ${senderName}
Address: ${senderAddress || "[Sender Address]"}

Recipient (To):
Name: ${recipientName}
Address: ${recipientAddress || "[Recipient Address]"}

Facts of the Matter:
${facts}

Demand / Relief Sought:
${demand}

Response Period: ${responseDays || 15} days

Structure the notice with these sections in order:
1. Date and reference line
2. "To," block with recipient details
3. "From," block with sender details
4. Subject line in bold style (use ALL CAPS for emphasis instead of markdown)
5. "Sir/Madam," salutation
6. Numbered paragraphs presenting the facts
7. The legal basis (referencing applicable Indian Acts in general terms)
8. The formal demand with the response period
9. Statement of consequences if not complied with
10. Closing ("Yours faithfully," + sender name)

Output ONLY the notice text. No markdown formatting, no asterisks, no commentary.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userMessage },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Too many requests. Please try again shortly." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please try again later." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const noticeText = data.choices?.[0]?.message?.content;

    if (!noticeText) throw new Error("No notice content returned by AI");

    return new Response(JSON.stringify({ noticeText }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("generate-notice error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "An unexpected error occurred" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});