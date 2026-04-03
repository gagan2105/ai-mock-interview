import { OpenAI } from "openai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  try {
    const { resumeText } = await req.json();

    if (!resumeText) {
      return NextResponse.json({ error: "No resume text provided" }, { status: 400 });
    }

    // FAILSAFE: Mock Optimization Fallback if API Key is missing
    if (!process.env.OPENAI_API_KEY) {
      const mockOptimizations = [
        {
          legacy: "Lead a team to develop new features.",
          optimized: "Spearheaded a cross-functional team of 5 to architect and deploy high-concurrency features, improving domain throughput by 35%.",
          signalIncrease: 45,
          insight: "Increased quantification and leadership visibility."
        },
        {
          legacy: "Fixed some bugs in the monolith.",
          optimized: "Refactored legacy SQL substrate to resolve complex N+1 query bottlenecks, reducing P99 latency by 120ms.",
          signalIncrease: 38,
          insight: "Highlighted deep technical resolution skills."
        },
        {
          legacy: "Worked on the scaling project.",
          optimized: "Orchestrated the migration to a distributed microservices architecture, scaling system capacity to handle 10M+ daily active sessions.",
          signalIncrease: 55,
          insight: "Demonstrated architectural scalability expertise."
        },
      ];
      
      // Filter or repeat mock to match input size roughly
      return NextResponse.json({ optimizations: mockOptimizations });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const systemPrompt = `
      You are a world-class Engineering Recruiter and Career Strategist. 
      Your task is to take "Low-Signal" resume bullets and transform them into "High-Signal" STAR-based (Situation, Task, Action, Result) engineering vectors.
      
      BEHAVIORAL DIRECTIVES:
      1. SENIORITY SIGNAL: Use strong action verbs (Architected, Optimized, Refactored, Spearheaded).
      2. QUANTIFICATION: Every bullet point should attempt to include a metric (Latency reduced by X%, Scaled to Y users, Increased efficiency by Z%).
      3. TECHNICAL DEPTH: Mention specific architectural trade-offs or technical substrates (e.g., "Refactored SQL vectors to solve N+1 query latency").
      4. CONCISENESS: Keep bullets high-impact and professional.
      
      OUTPUT FORMAT:
      Return a JSON array of objects where each object has:
      - legacy: The original text.
      - optimized: Your high-signal rewrite.
      - signalIncrease: A percentage (0-100) representing how much this improves the seniority signal.
      - insight: A brief 5-word explanation of why the change was made.
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Analyze and optimize these resume bullets: \n\n${resumeText}` },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const result = JSON.parse(response.choices[0].message.content || "[]");

    return NextResponse.json({ optimizations: result });
  } catch (error: any) {
    console.error("Optimization Error:", error);
    return NextResponse.json(
      { error: "Failed to optimize career vectors" },
      { status: 500 }
    );
  }
}
