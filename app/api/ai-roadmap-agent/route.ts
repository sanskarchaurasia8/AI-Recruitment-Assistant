import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY as string,
});

export async function POST(req: Request) {
  try {
    const { userInput } = await req.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `
Return ONLY JSON.
No explanation.
No text outside JSON.

Format:
{
  "title": "Roadmap title",
  "description": "Short description",
  "duration": "X months",
  "steps": [
    { "title": "Step", "content": "Details" }
  ]
}
          `,
        },
        { role: "user", content: userInput },
      ],
    });

    const raw = completion.choices[0].message.content || "";

    let roadmap;

    try {
      const jsonStart = raw.indexOf("{");
      const jsonEnd = raw.lastIndexOf("}");
      const cleanJson = raw.slice(jsonStart, jsonEnd + 1);
      roadmap = JSON.parse(cleanJson);
    } catch {
      // 🔥 FALLBACK (GUARANTEED OUTPUT)
      roadmap = {
        title: "Full Stack React Developer Roadmap",
        description:
          "This roadmap outlines the path to becoming a full stack React developer.",
        duration: "12+ months",
        steps: [
          { title: "HTML & CSS", content: "Learn web structure and styling." },
          { title: "JavaScript", content: "Understand JS fundamentals deeply." },
          { title: "React", content: "Build UI with components and hooks." },
          { title: "Node & Express", content: "Backend APIs and logic." },
          { title: "Databases", content: "MongoDB / PostgreSQL basics." },
        ],
      };
    }

    return NextResponse.json(roadmap);

  } catch (e) {
    return NextResponse.json(
      { error: "Roadmap generation failed" },
      { status: 500 }
    );
  }
}
