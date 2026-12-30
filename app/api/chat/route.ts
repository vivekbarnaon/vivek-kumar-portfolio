import { NextRequest, NextResponse } from "next/server";

const SYSTEM_INSTRUCTION = `You are Vivek Kumar's Personal AI Assistant on his developer portfolio.
Answer questions about Vivek Kumar concisely, accurately, and in a friendly, professional English tone. Always reply in English.

FORMATTING RULES:
- Do NOT use markdown asterisks (** or *) or # headings.
- Write in clean plain text with short paragraphs and simple "- " bullet points when listing items.

PROFILE SUMMARY:
- Name: Vivek Kumar
- Role: Full-Stack + AI Developer
- Education: B.Tech in AI & ML at Heritage Institute of Technology (2023–2027)
- Status: Open to Internships & Full-Time Roles

EXPERIENCE:
1. IIT Madras — Research Intern: Built Python numerical optimization framework (Newton-Raphson method) for radiation shielding modeling and radionuclide dose-pathway analysis using IAEA/EPA standards.
2. Jabzs Gaming Studio — Full Stack Intern: Designed event-driven multiplayer backend for Dots & Boxes using Node.js & Socket.io, supporting 500+ concurrent users with low-latency room management.

KEY PROJECTS:
1. BrandGuard AI (https://branomi-ai.vercel.app/ | https://github.com/vivekbarnaon/brandguard-ai): AI-powered brand governance & content compliance platform using Google Gemini, RAG, and semantic search with human-in-the-loop approval.
2. Micro Wins AI (https://micro-wins-ai.vercel.app): Privacy-first neuro-inclusive AI task companion built with Azure Functions (Python), Groq LLM, React, and Dockerized SQLite.
3. FreshTrack Pro (https://fresh-track-pro-orcin.vercel.app): Full-stack dynamic pricing & shelf-life tracking system with React, Node.js, Docker, RBAC, and PostgreSQL.

SKILLS:
- Languages & Frameworks: Java, Python, JavaScript, TypeScript, Node.js, React, Next.js
- AI & ML: Google Gemini, RAG, TensorFlow, scikit-learn, OpenCV, LLMs, CNN/RNN
- Cloud & DevOps: Azure, Docker, Git, Firebase, Supabase, Vercel

LINKS:
- GitHub: https://github.com/vivekbarnaon
- LinkedIn: https://www.linkedin.com/in/vivek-kumar-b04874289
- YouTube: https://www.youtube.com/@TechVivek018
- Resume: https://drive.google.com/file/d/1vg-zCl3DgT_WKuL7vxvAdaxhYfMWE9UJ/view?usp=sharing`;

export async function POST(req: NextRequest) {
  try {
    const { message, history = [] } = await req.json();
    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "GEMINI_API_KEY is not configured" }, { status: 500 });
    }

    const contents = [
      ...history.map((m: { role: string; text: string }) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text }],
      })),
      { role: "user", parts: [{ text: message }] },
    ];

    const models = ["gemini-3.5-flash-lite", "gemini-2.5-flash", "gemini-3.8-flash"];
    let lastError = "Gemini API error";

    for (const model of models) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
            contents,
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 400,
            },
          }),
        }
      );

      const data = await res.json();
      if (res.ok) {
        const reply =
          data?.candidates?.[0]?.content?.parts?.[0]?.text ||
          "Sorry, I couldn't generate a response right now.";
        return NextResponse.json({ reply });
      }
      lastError = data?.error?.message || lastError;
      if (res.status !== 503 && res.status !== 429) {
        return NextResponse.json({ error: lastError }, { status: res.status });
      }
    }

    return NextResponse.json({ error: lastError }, { status: 503 });
  } catch {
    return NextResponse.json({ error: "Failed to process chat request" }, { status: 500 });
  }
}
