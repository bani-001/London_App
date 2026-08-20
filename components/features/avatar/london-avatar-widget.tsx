"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLondon } from "@/lib/storage/store";
import { londonVoice } from "@/lib/audio/voice-synthesizer";
import { soundEffects } from "@/lib/audio/sound-effects";
import {
  Mic,
  MicOff,
  MessageSquare,
  Sparkles,
  X,
  Send,
  Volume2,
  VolumeX,
  BellRing,
  RotateCcw,
} from "lucide-react";
import { toast } from "sonner";

export const LondonAvatarWidget: React.FC = () => {
  const { profile, tasks } = useLondon();
  const [isOpen, setIsOpen] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [expression, setExpression] = useState<
    "idle" | "listening" | "thinking" | "speaking" | "delighted" | "roasting" | "nagging"
  >("idle");

  const [inputMessage, setInputMessage] = useState("");
  const [chatLog, setChatLog] = useState<
    { sender: "user" | "london"; message: string; timestamp: string }[]
  >([
    {
      sender: "london",
      message:
        "morning. three high-value targets are pinned to your orbit. hit play on the turntable and let's get the momentum rolling.",
      timestamp: "09:00 AM",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatLog, isOpen]);

  // Proactive automated spoken reminder blurt
  useEffect(() => {
    const timer = setTimeout(() => {
      const urgentTask = tasks.find((t) => t.status !== "completed") || tasks[0];
      if (urgentTask && !isMuted) {
        const blurt = `hey, quick check-in: ${urgentTask.title} is currently top priority. let's knock it out so it stops taking up background ram in your head.`;
        setExpression("nagging");
        londonVoice.speak(blurt, {
          onEnd: () => setExpression("idle"),
        });
      }
    }, 12000);

    return () => clearTimeout(timer);
  }, [tasks, isMuted]);

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim()) return;

    soundEffects.playBrassClick();

    const userText = inputMessage.trim();
    const timeNow = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    setChatLog((prev) => [...prev, { sender: "user", message: userText, timestamp: timeNow }]);
    setInputMessage("");
    setExpression("thinking");

    setTimeout(() => {
      let reply = "";
      const lower = userText.toLowerCase();

      if (lower.includes("hello") || lower.includes("hi")) {
        reply = "i know for a fact you opened this tab to work on memory management algorithms. let me fire up the deck.";
        setExpression("roasting");
      } else if (lower.includes("task") || lower.includes("due") || lower.includes("priority")) {
        reply = "your top task is currently pinned to the orbit. 25 minutes on the turntable and we conquer it.";
        setExpression("speaking");
      } else if (lower.includes("stress") || lower.includes("tired") || lower.includes("overwhelmed")) {
        reply = "hey. stop. you've been grinding hard today. close the deck, take a breather, and let's tackle this step by step.";
        setExpression("delighted");
      } else {
        reply = `got it. recording "${userText}" into your command ledger. zero notes—let's keep the streak alive.`;
        setExpression("speaking");
      }

      setChatLog((prev) => [...prev, { sender: "london", message: reply, timestamp: timeNow }]);

      if (!isMuted) {
        londonVoice.speak(reply, {
          onStart: () => setExpression("speaking"),
          onEnd: () => setExpression("idle"),
        });
      } else {
        setExpression("idle");
      }
    }, 600);
  };

  const toggleVoiceMode = () => {
    setIsVoiceActive(!isVoiceActive);
    if (!isVoiceActive) {
      soundEffects.playChime();
      setExpression("listening");
      toast.info("Voice Mode Active — Speak into your microphone");
      setTimeout(() => {
        const voiceReply = "listening. tell me what objective we're conquering next.";
        setExpression("speaking");
        londonVoice.speak(voiceReply, {
          onEnd: () => setExpression("idle"),
        });
      }, 1000);
    } else {
      setExpression("idle");
      londonVoice.stop();
    }
  };

  const getAvatarBadge = () => {
    switch (expression) {
      case "listening":
        return "bg-groove-teal text-white animate-pulse";
      case "thinking":
        return "bg-brass-light text-ink-charcoal animate-spin";
      case "speaking":
        return "bg-success-sage text-white";
      case "roasting":
        return "bg-alert-rust text-white";
      case "nagging":
        return "bg-status-amber text-white";
      case "delighted":
        return "bg-brass-dark text-white";
      default:
        return "bg-primary-light text-brass-light";
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Expanded Chat Drawer */}
      {isOpen && (
        <div className="mb-4 w-[360px] sm:w-[400px] h-[500px] bg-primary-dark border-2 border-brass-dark rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200 card-lift">
          {/* Drawer Header */}
          <div className="p-4 bg-primary-light/80 border-b border-primary-light flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-brass-light bg-surface-card flex items-center justify-center font-display-hero text-xl text-brass-light font-bold">
                L
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-headline-md text-sm text-brass-light font-bold">London AI</h3>
                  <span className="font-label-mono text-[9px] uppercase px-2 py-0.5 rounded-full bg-brass-light/20 text-brass-light border border-brass-light/40">
                    Intensity {profile.personality_intensity}/5
                  </span>
                </div>
                <span className="font-label-mono text-[10px] text-ink-muted">
                  {expression.toUpperCase()} // VOICE READY
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1 text-brass-light">
              <button
                onClick={() => {
                  setIsMuted(!isMuted);
                  if (!isMuted) londonVoice.stop();
                }}
                className="p-1.5 rounded-full hover:bg-primary-dark transition-colors"
                title={isMuted ? "Unmute Voice" : "Mute Voice"}
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full hover:bg-primary-dark transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 font-body-md text-xs">
            {chatLog.map((log, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${log.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 shadow-md ${
                    log.sender === "user"
                      ? "bg-brass-dark text-white rounded-br-none"
                      : "bg-surface-card border border-primary-light text-on-surface rounded-bl-none font-accent-script text-base leading-snug"
                  }`}
                >
                  {log.message}
                </div>
                <span className="font-label-mono text-[9px] text-ink-muted mt-1 px-1">
                  {log.timestamp}
                </span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Controls */}
          <form onSubmit={handleSendMessage} className="p-3 bg-primary-dark border-t border-primary-light flex gap-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask London or enter objective..."
              className="flex-1 bg-surface-container-low border border-outline-variant/50 rounded-xl px-3 py-2 text-xs text-on-surface placeholder-outline-variant input-inset focus:outline-none focus:border-brass-light"
            />
            <button
              type="button"
              onClick={toggleVoiceMode}
              className={`p-2 rounded-xl border transition-colors ${
                isVoiceActive
                  ? "bg-alert-rust border-alert-rust text-white animate-pulse"
                  : "bg-surface-card border-primary-light text-brass-light hover:bg-primary-light"
              }`}
              title="Toggle Voice Mode"
            >
              {isVoiceActive ? <MicOff size={16} /> : <Mic size={16} />}
            </button>
            <button
              type="submit"
              className="brass-button p-2 rounded-xl text-ink-charcoal font-bold flex items-center justify-center"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}

      {/* Floating Avatar Launcher Dock */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => {
            soundEffects.playBrassClick();
            setIsOpen(!isOpen);
          }}
          className="relative group hover:scale-105 transition-transform"
        >
          <div className="w-14 h-14 rounded-full border-2 border-brass-light shadow-beveled overflow-hidden bg-primary-dark flex items-center justify-center">
            <span className="font-display-hero text-2xl text-brass-light font-bold">L</span>
          </div>

          {/* Animated Audio Waveform Indicator */}
          <div
            className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border border-brass-light flex items-end justify-center gap-[2px] p-1 pb-1.5 shadow-md ${getAvatarBadge()}`}
          >
            <div className="w-0.5 h-full bg-current waveform-bar rounded-full" />
            <div className="w-0.5 h-3/4 bg-current waveform-bar rounded-full" />
            <div className="w-0.5 h-1/2 bg-current waveform-bar rounded-full" />
          </div>
        </button>
      </div>
    </div>
  );
};
