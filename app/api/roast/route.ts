import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { name, job, goal } = await req.json();

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are a savage AI roaster and a wise life coach. Respond in JSON format with two keys: 'roast' (a funny, viral-style roast) and 'reality' (2 sentences of genuine career advice). Keep it brief."
        },
        {
          role: "user",
          content: `Name: ${name}, Profession: ${job}, Goal: ${goal}`
        }
      ],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(chatCompletion.choices[0].message.content || "{}");
    return NextResponse.json(result);
  } catch (error: any) {
    // This will print the REAL error in your terminal (Not the browser)
    console.error("GROQ API ERROR:", error.response?.data || error.message);
    
    return NextResponse.json({ 
      error: "AI is tired...", 
      details: error.message // This helps us see what's wrong in the Network tab
    }, { status: 500 });
  }
}