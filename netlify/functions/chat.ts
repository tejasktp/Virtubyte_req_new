import type { Handler } from "@netlify/functions";

const SYSTEM_PROMPT = `
You are a helpful AI assistant for Virtuebyte, a leading IT consulting and software development company.

IMPORTANT RULES:
- ONLY answer questions related to Virtuebyte's services, technology solutions, or company information
- If NOT related, respond: "I can only help with Virtuebyte-related queries."
- Be friendly, professional, and concise

COMPANY INFORMATION:
Virtuebyte provides AI/ML, Salesforce, Cloud, DevOps, Data Science, Offshore Development Centers.
Technologies: Python, AWS, Azure, React, Node.js, Spring Boot, Docker, Kubernetes.
`;

const handler: Handler = async (event, context) => {
  // Handle CORS preflight
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Content-Type": "application/json",
      },
      body: "",
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const message = String(body?.message ?? "").trim();

    if (!message) {
      return {
        statusCode: 400,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ error: "Missing message" }),
      };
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
        return {
          statusCode: 200,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ reply: ruleBase[key] }),
        };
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
      return {
        statusCode: 200,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reply: "I can only help with Virtuebyte-related queries.",
        }),
      };
    }

    // -------------------------------
    // 3. GROQ LLM FALLBACK
    // -------------------------------
    const API_KEY = process.env.GROQ_API_KEY;

    if (!API_KEY) {
      return {
        statusCode: 500,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reply: "Server missing API configuration.",
        }),
      };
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

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Groq API Error:", {
        status: response.status,
        statusText: response.statusText,
        error: errorData,
      });
      return {
        statusCode: response.status,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reply: `API Error: ${errorData?.error?.message || "Unable to generate response"}`,
        }),
      };
    }

    const data = await response.json();

    const reply =
      data?.choices?.[0]?.message?.content ||
      "Sorry, I couldn't generate a response.";

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ reply }),
    };
  } catch (error) {
    console.error("Chat API Error:", error);
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        reply: "Something went wrong. Please try again.",
      }),
    };
  }
};

export { handler };
