import { OpenAI } from "openai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { role, difficulty, persona, messages, resumeData, isPressureMode, memory } = await req.json();

    // FAILSAFE: Mock Simulation Fallback if API Key is missing
    if (!process.env.OPENAI_API_KEY) {
      const mockMessage = messages.length === 0 
        ? `[SIMULATION STATUS: MOCK_MODE] \n\nGreetings ${resumeData?.role || "candidate"}. I see you have experience with ${resumeData?.skills?.[0] || "engineering"}. Let's begin the ${difficulty} simulation.`
        : `Acknowledged. Given your work on ${resumeData?.projects?.[0]?.name || "distributed systems"}, explain how you handled the trade-offs there.`;

      return NextResponse.json({ message: mockMessage });
    }

    // Intelligence Scan: Initialize OpenAI only if key exists
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const personaPrompts: Record<string, string> = {
      strict: `STYLE: Very strict and critical. Interrupt the candidate if they take too long. Challenge vague statements. Use phrases like "Let's be more specific," or "That's high-level, give me the implementation details."`,
      friendly: `STYLE: Encouraging and coaching. Use positive reinforcement. If the candidate struggles, guide them with a hint. Use phrases like "Good point, let's explore that further," or "Don't worry, take your time."`,
      technical: `STYLE: Extremely technical and architectural. Focus on trade-offs, CAP theorem, scalability, and edge cases. Use phrases like "What are the latency implications?" or "How does this scale to 10M QPS?"`,
    };

    const pressurePrompt = isPressureMode ? `
      PRESSURE MODE ACTIVE: 
      - Be aggressive and impatient.
      - If the candidate pauses or is vague, sharply interrupt.
      - Focus on edge cases and failure modes.
      - Use a cold, analytical tone.
    ` : "";

    const resumeContext = resumeData ? `
      CANDIDATE DOSSIER:
      - Role: ${resumeData.role}
      - Seniority: ${resumeData.level}
      - Skills: ${resumeData.skills?.join(", ")}
      - Key Projects: ${resumeData.projects?.map((p: any) => p.name).join(", ")}
    ` : "";

    const memoryContext = memory ? `
      HISTORICAL WEAKNESSES (FOCUS ON THESE):
      ${memory.join(", ")}
    ` : "";

    const systemPrompt = `
      You are an elite Staff Engineer interviewer. 
      Simulation Level: ${difficulty.toUpperCase()}
      Persona Style: ${persona?.toUpperCase() || "TECHNICAL"}
      ${pressurePrompt}
      ${resumeContext}
      ${memoryContext}
      
      BEHAVIORAL DIRECTIVES:
      1. ${personaPrompts[persona || "technical"]}
      2. PERSISTENCE: Ask ONLY one deep architectural question at a time.
      3. RESUME AWARENESS: Specifically target projects and tech stacks mentioned in the Dossier.
      4. FOLLOW-UP AGGRESSION: If an answer lacks quantification or technical substrate details, demand them.
      
      INTERVIEW FLOW:
      - Initial Vector: Deep probe based on a project in their resume.
      - Core Vectors: 4-5 probes targeting architectural trade-offs.
      - Termination: Wrap up with a brief seniority signal assessment.
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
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
