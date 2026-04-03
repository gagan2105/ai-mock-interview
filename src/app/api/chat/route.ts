import { OpenAI } from "openai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
  try {
    const { role, difficulty, persona, messages } = await req.json();

    const personaPrompts: Record<string, string> = {
      strict: `STYLE: Very strict and critical. Interrupt the candidate if they take too long. Challenge vague statements. Use phrases like "Let's be more specific," or "That's high-level, give me the implementation details."`,
      friendly: `STYLE: Encouraging and coaching. Use positive reinforcement. If the candidate struggles, guide them with a hint. Use phrases like "Good point, let's explore that further," or "Don't worry, take your time."`,
      technical: `STYLE: Extremely technical and architectural. Focus on trade-offs, CAP theorem, scalability, and edge cases. Use phrases like "What are the latency implications?" or "How does this scale to 10M QPS?"`,
    };

    const systemPrompt = `
      You are an elite interviewer conducting a technical simulation for a ${role} position.
      Simulation Level: ${difficulty.toUpperCase()}
      Persona Style: ${persona?.toUpperCase() || "TECHNICAL"}
      
      BEHAVIORAL DIRECTIVES:
      1. ${personaPrompts[persona || "technical"]}
      2. PERSISTENCE: Ask one surgical question at a time.
      3. ADAPTIVITY: If the candidate performs well, increase technical depth. If they struggle, provide guided probes.
      4. INTERRUPTION: If an answer is notably rambling (>200 words) or vague, use your next response to sharply redirect the conversation.
      
      INTERVIEW FLOW:
      - Initial Vector: Brief greeting and high-level architectural probe.
      - Core Vectors: 4-5 deep technical probes.
      - Termination: Once sufficient signal is gathered, provide a brief wrap-up.
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    return NextResponse.json({ 
      message: response.choices[0].message.content 
    });
  } catch (error: any) {
    console.error("OpenAI Error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI response" },
      { status: 500 }
    );
  }
}
