import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { userInput } = await req.json();

    if (!userInput || userInput.trim() === "") {
      return NextResponse.json(
        { error: "User input is required" },
        { status: 400 }
      );
    }

    console.log("Groq AI request:", userInput);

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant", // ✅ LATEST & WORKING
      messages: [
        {
          role: "system",
          content:
            "You are an AI Career Coach. Give clear, practical career guidance for students.",
        },
        {
          role: "user",
          content: userInput,
        },
      ],
    });

    const response =
      completion.choices[0]?.message?.content ||
      "No response from AI";

    console.log("Groq AI response generated");

    return NextResponse.json({
      status: "Completed",
      output: response,
    });

  } catch (error) {
    console.error("Groq AI error:", error);

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
