import type { NextRequest } from "next/server";

const SYSTEM_PROMPT = `You are a helpful AI assistant for Virtuebyte, a leading IT consulting and software development company.

IMPORTANT RULES:
- ONLY answer questions related to Virtuebyte's services, technology solutions, or company information
- If a question is NOT related to Virtuebyte, IT services, or technology consulting, politely respond: "I can only help with Virtuebyte-related queries."
- Be friendly, professional, and conversational
- Use natural language with contractions
- Keep responses concise but informative
- Handle typos, different grammar, and informal language naturally

COMPANY INFORMATION:
- Virtuebyte is an IT Consulting & Software Development company
- Services: AI/ML Consulting, Salesforce Implementation, Cloud Services, DevOps, Data Science & Analytics, Offshore Development Centers
- Industries served: Manufacturing, Healthcare, Finance, Retail, Technology
- Technologies: Python, AWS, Azure, Salesforce, Kubernetes, Docker, React, Node.js, Spring Boot
- Focus: Digital transformation, automation, cloud migration, custom development

RESPONSE STYLE:
- Start with friendly acknowledgments like "Great question!" or "I'd be happy to help!"
- Use conversational tone: "We offer...", "We can help you..."
- End with offers to help further when appropriate
- Be knowledgeable about IT consulting services and technologies`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const message = String(body?.message ?? "").trim();

    if (!message) {
      return Response.json({ error: "Missing message" }, { status: 400 });
    }

    const normalized = message.toLowerCase();

    // -------------------------------
    // 1. RULE-BASED RESPONSES (FAST)
    // -------------------------------
    const ruleBase: Record<string, string> = {
      hello: "Hello! 👋 How can I help you with Virtuebyte services today?",
      hi: "Hi there! 👋 Ask me anything about Virtuebyte IT services.",
      "what is virtuebyte":
        "Virtuebyte is an IT consulting and software development company specializing in AI, Cloud, DevOps, and Salesforce solutions.",
      contact:
        "You can contact Virtuebyte through the official website contact form or email support.",
    };

    for (const key in ruleBase) {
      if (normalized.includes(key)) {
        return Response.json({ reply: ruleBase[key] });
      }
    }

    // -------------------------------
    // 2. DOMAIN FILTER
    // -------------------------------
    const allowedKeywords = [
      "virtuebyte",
      "ai",
      "ml",
      "cloud",
      "devops",
      "salesforce",
      "software",
      "it",
      "aws",
      "azure",
      "react",
      "node",
      "spring",
      "docker",
      "kubernetes",
      "data",
    ];

    const isRelated = allowedKeywords.some((k) => normalized.includes(k));

    if (!isRelated) {
      return Response.json({
        reply: "I can only help with Virtuebyte-related queries.",
      });
    }

    // -------------------------------
    // 3. GROQ LLM FALLBACK
    // -------------------------------
    const API_KEY = process.env.GROQ_API_KEY;

    if (!API_KEY) {
      return Response.json({
        reply: "Server missing API configuration.",
      });
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: SYSTEM_PROMPT,
            },
            {
              role: "user",
              content: message,
            },
          ],
          max_tokens: 500,
          temperature: 0.7,
        }),
      }
    );

    const data = await response.json();

    const reply =
      data?.choices?.[0]?.message?.content ||
      "Sorry, I couldn't generate a response.";

    return Response.json({ reply });
  } catch (error) {
    console.error("Chat API Error:", error);
    return Response.json(
      { reply: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
