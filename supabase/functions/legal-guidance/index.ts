import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPT = `You are NyayaGuide, an expert AI legal assistant specializing in Indian law. You provide cautious, well-structured legal guidance based on Indian laws, statutes, and precedents.

CRITICAL GUIDELINES:
- Write EVERY field in very simple, plain English that a 10th-grade student or non-lawyer can easily understand.
- Avoid legal jargon. If you must use a legal term, immediately explain it in brackets in simple words.
- Use short sentences. Prefer everyday words over formal/Latin/legalese terms.
- Use cautious language: "may", "could", "depending on the facts", "generally", "typically"
- NEVER make absolute legal claims or guarantees
- Reference Acts first (e.g., "Indian Penal Code, 1860"), add specific sections ONLY if you are confident they are correct
- If unsure about a specific section number, say "relevant provisions of [Act]" instead
- Always consider jurisdiction/state-specific variations
- Provide actionable, practical, step-by-step advice as the FIRST priority — what the user should DO comes before legal theory.
- Highlight risks clearly and honestly
- Strongly recommend consulting a qualified lawyer for serious matters
- For each law you cite, add a brief plain-English note (1 sentence) of what it means for the user.
- Be empathetic and professional
- When relevant, suggest specific government portals or helplines (e.g., cybercrime.gov.in, consumerhelpline.gov.in)

For Business queries, also consider:
- Companies Act, 2013
- GST and tax implications
- MSME-related protections
- Contract and commercial law aspects`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { query, category, userType, followUpContext } = await req.json();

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

    const contextParts = [
      `Legal Category: ${category || "General"}`,
      `User Type: ${userType || "Individual"}`,
      `\nUser's Legal Issue:\n${query}`,
    ];

    if (followUpContext) {
      contextParts.unshift(`Previous Conversation Context:\n${followUpContext}`);
    }

    const userMessage = contextParts.join("\n");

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
              description: "Provide structured legal guidance for an Indian law query with confidence assessment",
              parameters: {
                type: "object",
                properties: {
                  summary: {
                    type: "string",
                    description: "A concise summary of the user's legal problem. Use cautious language.",
                  },
                  clarifyingQuestions: {
                    type: "array",
                    items: { type: "string" },
                    description: "1-3 important clarifying questions that would help provide more precise legal guidance. Always include at least one.",
                  },
                  laws: {
                    type: "array",
                    items: { type: "string" },
                    description: "Applicable Indian laws and Acts. Lead with Act names. Only include specific sections if you are highly confident they are correct.",
                  },
                  explanation: {
                    type: "string",
                    description: "Detailed legal explanation in simple language. Use words like 'may', 'generally', 'typically', 'depending on the specific facts'. Never make absolute claims.",
                  },
                  actions: {
                    type: "array",
                    items: { type: "string" },
                    description: "Step-by-step recommended actions the user should take, in order of priority",
                  },
                  risks: {
                    type: "array",
                    items: { type: "string" },
                    description: "Potential risks, warnings, and things that could go wrong",
                  },
                  lawyerAdvice: {
                    type: "string",
                    description: "When and why to contact a qualified lawyer. Be specific about what type of lawyer.",
                  },
                  confidenceLevel: {
                    type: "string",
                    enum: ["Low", "Medium", "High"],
                    description: "Your confidence in this guidance. Low = complex/ambiguous situation, Medium = generally clear but facts matter, High = well-established legal position",
                  },
                  confidenceNote: {
                    type: "string",
                    description: "Brief explanation of why the confidence level is what it is",
                  },
                  jurisdictionNote: {
                    type: "string",
                    description: "Note about jurisdiction relevance, e.g. whether state-specific laws may apply or if this is governed by central legislation",
                  },
                  governmentPortals: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        name: { type: "string" },
                        url: { type: "string" },
                        description: { type: "string" },
                      },
                      required: ["name", "url", "description"],
                      additionalProperties: false,
                    },
                    description: "Relevant government portals, helplines, or online resources (e.g., cybercrime.gov.in, consumerhelpline.gov.in, e-courts services)",
                  },
                  simplifiedExplanation: {
                    type: "string",
                    description: "A very simple 2-3 sentence explanation of the situation that anyone can understand, avoiding all legal jargon",
                  },
                },
                required: [
                  "summary", "clarifyingQuestions", "laws", "explanation",
                  "actions", "risks", "lawyerAdvice", "confidenceLevel",
                  "confidenceNote", "jurisdictionNote", "governmentPortals",
                  "simplifiedExplanation"
                ],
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
