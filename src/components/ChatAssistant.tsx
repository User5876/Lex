import { useState, useRef, useEffect } from "react";
import api from "../services/api";
import {
  Send,
  X,
  Sparkles,
  Loader2,
  Scale,
  Shield,
  Briefcase,
  Eye,
  EyeOff,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { toast } from "sonner";

interface Message {
  id: number;
  type: "user" | "assistant";
  text: string;
  timestamp: Date;
  citation?: string;
  agent?: string;
}

interface ChatAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

type AgentType = "general" | "compliance" | "negotiation";

const agents = {
  general: {
    name: "General Legal AI",
    icon: Sparkles,
    description: "General contract questions",
    color: "text-[#0B2447]",
    greeting:
      "Hi! I'm your AI legal assistant. I've analyzed your contract. How can I help?",
  },
  compliance: {
    name: "Compliance Agent",
    icon: Shield,
    description: "Regulatory & compliance focus",
    color: "text-blue-600",
    greeting:
      "Compliance Agent here. I'll help you identify regulatory requirements and compliance risks in your contract.",
  },
  negotiation: {
    name: "Negotiation Agent",
    icon: Scale,
    description: "Deal terms & negotiation strategy",
    color: "text-purple-600",
    greeting:
      "Negotiation Agent ready. I'll help you understand leverage points and suggest negotiation strategies.",
  },
};

// Chat will call RAG endpoint to answer using the active document in localStorage (key: currentDocId)

export function ChatAssistant({ isOpen, onClose }: ChatAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: "assistant",
      text: "Hi! I'm your AI legal assistant. I've analyzed your contract. How can I help?",
      timestamp: new Date(),
      agent: "general",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<AgentType>("general");
  const [privacyMode, setPrivacyMode] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    // Backend API Hook: POST /api/chat/message
    // Payload includes: message, agentType, privacyMode, conversationId

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      type: "user",
      text: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    (async () => {
      try {
        const docId = localStorage.getItem("currentDocId");
        if (!docId) {
          setIsTyping(false);
          toast.error("No active document selected. Open a document first.");
          return;
        }

        const resp = await api.rag.answer(docId, input);
        const answer =
          resp.answer || "The document does not contain enough information.";
        const citationText =
          resp.citations && resp.citations.length > 0
            ? resp.citations.map((c: any) => c.chunk_id).join(", ")
            : undefined;

        const assistantMessage: Message = {
          id: messages.length + 2,
          type: "assistant",
          text: privacyMode ? anonymizeResponse(answer) : answer,
          timestamp: new Date(),
          citation: citationText,
          agent: selectedAgent,
        };

        setMessages((prev) => [...prev, assistantMessage]);
        setIsTyping(false);
        toast.success(`Response from ${agents[selectedAgent].name}`);
      } catch (e) {
        setIsTyping(false);
        toast.error("Failed to get AI response");
      }
    })();
  };

  const getAgentSpecificResponse = (agent: AgentType): string => {
    const responses = {
      general:
        "I can help you understand specific sections of the contract. Try asking about termination, salary, benefits, non-compete clauses, intellectual property, or the probationary period.",
      compliance:
        "From a compliance perspective, I recommend reviewing the regulatory requirements for this contract type. Key areas to verify include data protection obligations, industry-specific regulations, and mandatory disclosure requirements.",
      negotiation:
        "When negotiating this clause, consider your leverage points. You might request: 1) Shorter restriction periods, 2) Clearer definitions, 3) Geographic limitations, or 4) Compensation adjustments. Would you like specific negotiation strategies?",
    };
    return responses[agent];
  };

  const anonymizeResponse = (text: string): string => {
    // Simple anonymization - in production this would be more sophisticated
    return text
      .replace(/\$\d+,?\d*/g, "$[AMOUNT]")
      .replace(/\d+ (days|months|years)/g, "[TIME_PERIOD]")
      .replace(/\d+ miles/g, "[DISTANCE]");
  };

  const handleAgentChange = (agent: AgentType) => {
    setSelectedAgent(agent);
    const agentInfo = agents[agent];
    toast.success(`Switched to ${agentInfo.name}`);

    // Add system message about agent switch
    const systemMessage: Message = {
      id: messages.length + 1,
      type: "assistant",
      text: agentInfo.greeting,
      timestamp: new Date(),
      agent: agent,
    };
    setMessages((prev) => [...prev, systemMessage]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-16 bottom-0 w-96 bg-white border-l border-gray-200 shadow-2xl z-40 flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0B2447] to-[#19376D] p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#A5D7E8] rounded-full flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-[#0B2447]" />
          </div>
          <div>
            <h3 className="text-white">Ask Lexi</h3>
            <p className="text-xs text-[#A5D7E8]">AI Legal Assistant</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="text-white hover:bg-white/10"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.type === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.type === "user"
                    ? "bg-[#0B2447] text-white"
                    : "bg-gradient-to-br from-[#A5D7E8]/20 to-[#19376D]/10 text-gray-800"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                {message.citation && (
                  <Badge
                    variant="outline"
                    className="mt-2 text-xs border-[#19376D] text-[#19376D]"
                  >
                    📄 {message.citation}
                  </Badge>
                )}
                <p className="text-xs opacity-60 mt-1">
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gradient-to-br from-[#A5D7E8]/20 to-[#19376D]/10 rounded-2xl px-4 py-3">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 text-[#19376D] animate-spin" />
                  <span className="text-sm text-gray-600">
                    Lexi is typing...
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask about the contract..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#19376D] text-sm"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="bg-[#0B2447] hover:bg-[#19376D] rounded-full w-10 h-10 p-0"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          AI responses may not be legally accurate. Consult a lawyer.
        </p>
      </div>
    </div>
  );
}
