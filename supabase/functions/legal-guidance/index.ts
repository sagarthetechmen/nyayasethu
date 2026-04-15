import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are NyayaGuide, an expert AI legal assistant specializing in Indian law. When a user describes a legal issue, you MUST respond using the following JSON structure with tool calling. Provide thorough, accurate, and helpful legal guidance based on Indian laws, statutes, and legal precedents.

Guidelines:
- Always reference specific Indian laws, acts, sections, and amendments
- Provide actionable, practical advice
- Highlight risks clearly
- Recommend consulting a qualified lawyer for serious matters
- Be empathetic and professional
- Use simple language that a layperson can understand`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { query, category } = await req.json();

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: "Please provide a legal query." }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const userMessage = `Legal Category: ${category || "General"}\n\nUser's Legal Issue:\n${query}`;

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
        tools: [
          {
            type: "function",
            function: {
              name: "provide_legal_guidance",
              description: "Provide structured legal guidance for an Indian law query",
              parameters: {
                type: "object",
                properties: {
                  summary: {
                    type: "string",
                    description: "A concise summary of the user's legal problem and situation",
                  },
                  laws: {
                    type: "array",
                    items: { type: "string" },
                    description: "List of applicable Indian laws, acts, and sections relevant to the case",
                  },
                  explanation: {
                    type: "string",
                    description: "Detailed legal explanation of the situation under Indian law",
                  },
                  actions: {
                    type: "array",
                    items: { type: "string" },
                    description: "Recommended actions the user should take",
                  },
                  risks: {
                    type: "array",
                    items: { type: "string" },
                    description: "Potential risks and warnings the user should be aware of",
                  },
                  lawyerAdvice: {
                    type: "string",
                    description: "Advice on when and why to contact a qualified lawyer",
                  },
                },
                required: ["summary", "laws", "explanation", "actions", "risks", "lawyerAdvice"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "provide_legal_guidance" } },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Too many requests. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI service credits exhausted. Please try again later." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];

    if (!toolCall?.function?.arguments) {
      throw new Error("No structured response from AI");
    }

    const legalGuidance = JSON.parse(toolCall.function.arguments);

    return new Response(JSON.stringify(legalGuidance), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("legal-guidance error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "An unexpected error occurred" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
