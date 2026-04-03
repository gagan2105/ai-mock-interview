import { OpenAI } from "openai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
  try {
    const { role, difficulty, persona, messages } = await req.json();

    // FAILSAFE: Mock Simulation Fallback if API Key is missing
    if (!process.env.OPENAI_API_KEY) {
      const mockQuestions: Record<string, string[]> = {
        swe: [
          "Explain the trade-offs of microservices vs. monoliths in a high-traffic e-commerce domain.",
          "How would you optimize an N+1 query problem in a production database substrate?",
          "Can you walkthrough your architectural decision when scaling a real-time notification engine?",
          "How do you handle race conditions in a distributed system with millions of QPS?"
        ],
        pm: [
          "How would you prioritize features for a new precision AI product with limited engineering bandwidth?",
          "Explain a situation where you had to make a data-driven pivot despite stakeholder resistance.",
          "What success metrics would you define for a neural search engine's initial MVP?",
          "How do you balance technical debt vs. speed of delivery in a high-growth environment?"
        ],
        ds: [
          "How do you address data leakage in a high-dimensional feature set?",
          "Explain the variance-bias trade-off in the context of neural substrate optimization.",
          "What's your approach to cross-validating a model with highly imbalanced class signals?",
          "How would you scale a real-time inference engine for 100k requests per second?"
        ]
      };

      const roleKey = role === "swe" || role === "pm" || role === "ds" ? role : "swe";
      const pool = mockQuestions[roleKey];
      const randomIndex = Math.floor(Math.random() * pool.length);
      
      // Simulate real-world response vector
      const mockMessage = messages.length === 0 
        ? `[SIMULATION STATUS: MOCK_MODE] \n\nGreetings candidate. I am your ${persona || "TECHNICAL"} evaluator. Let's begin. ${pool[0]}`
        : `Acknowledged. That's a solid vector. Let's pivot to vertical scaling: ${pool[randomIndex]}`;

      return NextResponse.json({ message: mockMessage });
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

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
