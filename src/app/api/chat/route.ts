import { getAIResponse } from "@/lib/ai";

type ChatRequest = {
  message?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as ChatRequest;
  const message = body.message?.trim();

  if (!message) {
    return Response.json({ error: "Message is required." }, { status: 400 });
  }

  const reply = await getAIResponse(message);

  // detect Arabic in the incoming message to suggest speech language
  const hasArabic = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(message);
  const lang = hasArabic ? "ar-EG" : "en-US";

  return Response.json({
    reply,
    lang,
    provider: "mock-placeholder",
  });
}