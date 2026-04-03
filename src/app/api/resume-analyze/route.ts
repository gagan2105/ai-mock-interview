import { OpenAI } from "openai";
import { NextRequest, NextResponse } from "next/server";
import { PDFParse } from "pdf-parse";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("resume") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Neural Extraction of Resume Substrate using PDFParse class
    let extractedText = "";
    try {
      const parser = new PDFParse({ data: buffer });
      const result = await parser.getText();
      extractedText = result.text;
    } catch (e) {
      console.error("PDF Parse Error:", e);
      return NextResponse.json({ error: "Failed to parse career substrate" }, { status: 500 });
    }

    // FAILSAFE: Mock Analysis if API Key is missing
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        success: true,
        summary: {
          role: "Senior Fullstack Engineer",
          level: "Senior",
          skills: ["React", "Next.js", "Node.js", "System Design"],
          weaknesses: ["Latency optimization", "Distributed caching"],
          projects: [
            { name: "Mission Control Dashboard", tech: ["Next.js", "Framer Motion"] }
          ],
          suggestedProbes: [
            "Explain your strategy for scaling real-time notification engines.",
            "How do you handle race conditions in high-concurrency substrates?"
          ]
        },
        rawText: extractedText.substring(0, 1000)
      });
    }

    // Intelligence Scan: Formulating High-Signal Resume Vector
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const systemPrompt = `
      You are a world-class Engineering Recruiter and Technical Lead.
      Your task is to extract "High-Signal" professional vectors from the provided resume text.
      
      OUTPUT FORMAT (STRICT JSON):
      {
        "role": "e.g. Frontend Engineer",
        "level": "Junior/Mid/Senior/Staff",
        "skills": ["skill1", "skill2"],
        "weaknesses": ["area1", "area2"],
        "projects": [{"name": "", "tech": [], "description": ""}],
        "suggestedProbes": ["Deep technical question 1", "Deep technical question 2"]
      }
      
      BEHAVIORAL DIRECTIVES:
      1. SENIORITY SIGNAL: Identify the candidate's actual engineering depth.
      2. GAP DETECTION: Look for missing technical substrates in their project history.
      3. PROBE FORMULATION: Generate 2 extremely deep technical questions based on their projects.
    `;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Analyze this resume substrate: \n\n${extractedText}` },
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");

    return NextResponse.json({
      success: true,
      summary: result,
      rawText: extractedText.substring(0, 2000)
    });
  } catch (error: any) {
    console.error("Resume Analysis Error:", error);
    return NextResponse.json(
      { error: "Failed to synthesize career intelligence" },
      { status: 500 }
    );
  }
}
