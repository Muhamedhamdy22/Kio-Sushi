"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type SpeechRecognitionResultEvent = {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
};

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionConstructor {
  new (): SpeechRecognitionInstance;
}

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

type ChatMessage = {
  role: "assistant" | "user";
  content: string;
};

type ChatResponse = {
  reply: string;
};

const initialMessages: ChatMessage[] = [
  {
    role: "assistant",
    content:
      "Welcome to Koi Sushi. Ask me about the menu, ingredients, or reservations.",
  },
];

export function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const [lastResponseLang, setLastResponseLang] = useState("en-US");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const supportsSpeech = useMemo(() => {
    if (typeof window === "undefined") return false;

    return Boolean(
      window.SpeechRecognition ||
        window.webkitSpeechRecognition ||
        window.speechSynthesis
    );
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, open]);

  // Speak the initial assistant greeting when the component mounts
  useEffect(() => {
    if (!supportsSpeech) return;

    if (messages.length > 0 && messages[0].role === "assistant") {
      speak(messages[0].content);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const SpeechRecognitionConstructor =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionConstructor) {
      return;
    }

    const recognition = new SpeechRecognitionConstructor();

    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onresult = (event: SpeechRecognitionResultEvent) => {
      const transcript = event.results[0]?.[0]?.transcript ?? "";

      if (transcript) {
        setInput(transcript);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.stop();
    };
  }, []);

  const speak = (text: string, lang?: string) => {
    if (
      typeof window === "undefined" ||
      !window.speechSynthesis
    ) {
      return;
    }

    const targetLang = lang ?? lastResponseLang ?? "en-US";

    const speakInternal = () => {
      const voices = window.speechSynthesis.getVoices();

      const langPrefix = targetLang.split("-")[0];

      let voice = voices.find(
        (v) =>
          v.lang &&
          v.lang.toLowerCase().startsWith(langPrefix)
      );

      if (!voice && voices.length > 0) {
        voice = voices[0];
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);

      utterance.lang = targetLang;

      if (voice) {
        utterance.voice = voice;
      }

      utterance.rate = 0.96;
      utterance.pitch = 0.92;

      window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.getVoices().length === 0) {
      const handler = () => {
        speakInternal();

        window.speechSynthesis.removeEventListener(
          "voiceschanged",
          handler
        );
      };

      window.speechSynthesis.addEventListener(
        "voiceschanged",
        handler
      );
    } else {
      speakInternal();
    }
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();

    if (!trimmed || isLoading) {
      return;
    }

    setMessages((current) => [
      ...current,
      {
        role: "user",
        content: trimmed,
      },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmed,
        }),
      });

      const data = (await response.json()) as ChatResponse & {
        lang?: string;
      };

      const reply =
        data.reply ??
        "I’m sorry, I couldn’t process that request.";

      const detectedLang = data.lang ?? "en-US";

      setLastResponseLang(detectedLang);

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: reply,
        },
      ]);

      speak(reply, detectedLang);
    } catch {
      const fallback =
        "The assistant is temporarily unavailable. Please use the reservation form or contact the host team directly.";

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: fallback,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    // Dynamically set recognition language based on current input
    // Arabic detection
    const hasArabicInput =
      /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(input);

    recognitionRef.current.lang = hasArabicInput
      ? "ar-EG"
      : "en-US";

    setIsListening(true);

    try {
      recognitionRef.current.start();
    } catch {
      setIsListening(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6">
      {open ? (
        <div className="mb-4 flex h-[34rem] w-[22rem] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-[1.75rem] border border-gold/20 bg-[#0d0b0a]/95 shadow-[0_24px_90px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:w-[24rem]">
          <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
            <div>
              <p className="font-serif text-xl text-gold">
                Koi Assistant
              </p>

              <p className="text-xs uppercase tracking-[0.28em] text-white/46">
                Text + Voice
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-white/10 px-3 py-1 text-sm text-white/76"
            >
              Close
            </button>
          </div>

          <div className="premium-scrollbar flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[84%] rounded-[1.25rem] px-4 py-3 text-sm leading-6 ${
                    message.role === "user"
                      ? "bg-[linear-gradient(135deg,#d6b06b,#9a6e2f)] text-black"
                      : "border border-white/8 bg-white/5 text-white/84"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {isLoading ? (
              <div className="flex justify-start">
                <div className="border border-white/8 bg-white/5 px-4 py-3 text-sm text-white/60">
                  <span className="inline-flex gap-1">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-gold" />

                    <span className="h-2 w-2 animate-pulse rounded-full bg-gold [animation-delay:150ms]" />

                    <span className="h-2 w-2 animate-pulse rounded-full bg-gold [animation-delay:300ms]" />
                  </span>
                </div>
              </div>
            ) : null}

            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-white/8 p-4">
            <div className="flex items-center gap-2 rounded-[1.25rem] border border-white/10 bg-white/5 p-2">
              <button
                type="button"
                onClick={toggleListening}
                disabled={!recognitionRef.current}
                className={`rounded-full px-3 py-2 text-sm transition ${
                  isListening
                    ? "bg-red-500/20 text-red-200"
                    : "bg-white/5 text-white/75"
                } disabled:cursor-not-allowed disabled:opacity-40`}
                aria-label="Toggle microphone"
              >
                {isListening ? "Stop Mic" : "Mic"}
              </button>

              <input
                value={input}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    void sendMessage(input);
                  }
                }}
                placeholder="Ask about sushi, allergens, or reservations"
                className="min-w-0 flex-1 bg-transparent px-2 text-sm text-white placeholder:text-white/35 focus:outline-none"
              />

              <button
                type="button"
                onClick={() => void sendMessage(input)}
                className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110"
              >
                Send
              </button>
            </div>

            <p className="mt-2 text-[11px] uppercase tracking-[0.2em] text-white/38">
              {isListening
                ? "Listening..."
                : "Speech recognition and synthesis ready"}
            </p>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-[linear-gradient(135deg,#d6b06b,#9a6e2f)] text-xl text-black shadow-[0_16px_50px_rgba(214,176,107,0.25)] transition-transform duration-300 hover:-translate-y-1"
        aria-label="Open AI assistant"
      >
        ✦
      </button>
    </div>
  );
}