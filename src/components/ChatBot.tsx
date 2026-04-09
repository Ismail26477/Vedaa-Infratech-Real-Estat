import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { allProjects } from "@/data/projects";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const KNOWLEDGE_BASE = allProjects.map((p) => ({
  title: p.title,
  location: p.location,
  developer: p.developer,
  price: p.priceRange,
  type: p.propertyType,
  sizes: p.sizes,
  description: p.description,
  slug: p.slug,
}));

function getAIResponse(userMsg: string): string {
  const msg = userMsg.toLowerCase();

  // Greeting
  if (/^(hi|hello|hey|good\s?(morning|evening|afternoon))/.test(msg)) {
    return "Hello! 👋 Welcome to Vedaa Infratech. I can help you with:\n\n• **Property information** & pricing\n• **Project details** & locations\n• **Investment guidance**\n• **Schedule a viewing**\n\nHow can I assist you today?";
  }

  // Price related
  if (msg.includes("price") || msg.includes("cost") || msg.includes("budget") || msg.includes("aed")) {
    const matches = KNOWLEDGE_BASE.filter(
      (p) =>
        msg.includes(p.title.toLowerCase()) ||
        msg.includes(p.location.toLowerCase().split(",")[0])
    );
    if (matches.length > 0) {
      return matches
        .map((m) => `**${m.title}** (${m.location})\n💰 ${m.price}\n📐 ${m.sizes}`)
        .join("\n\n");
    }
    return "Here are some of our price ranges:\n\n" +
      KNOWLEDGE_BASE.slice(0, 5)
        .map((p) => `• **${p.title}**: ${p.price}`)
        .join("\n") +
      "\n\nWould you like details on a specific project?";
  }

  // Location related
  if (msg.includes("location") || msg.includes("where") || msg.includes("area") || msg.includes("dubai")) {
    const locations = [...new Set(KNOWLEDGE_BASE.map((p) => p.location))];
    return "🗺️ We have projects in these locations:\n\n" +
      locations.map((l) => `• ${l}`).join("\n") +
      "\n\nWhich area interests you?";
  }

  // Developer related
  if (msg.includes("developer") || msg.includes("builder") || msg.includes("emaar") || msg.includes("damac") || msg.includes("sobha")) {
    const devMatch = KNOWLEDGE_BASE.filter((p) =>
      msg.includes(p.developer.toLowerCase().split(" ")[0])
    );
    if (devMatch.length > 0) {
      return `Here are projects by **${devMatch[0].developer}**:\n\n` +
        devMatch.map((p) => `• **${p.title}** — ${p.location} (${p.price})`).join("\n");
    }
    const devs = [...new Set(KNOWLEDGE_BASE.map((p) => p.developer))];
    return "🏗️ We work with top developers:\n\n" +
      devs.map((d) => `• ${d}`).join("\n") +
      "\n\nWould you like to see projects by a specific developer?";
  }

  // Specific project search
  const projectMatch = KNOWLEDGE_BASE.find(
    (p) =>
      msg.includes(p.title.toLowerCase()) ||
      msg.split(" ").some((word) => p.title.toLowerCase().includes(word) && word.length > 3)
  );
  if (projectMatch) {
    return `🏠 **${projectMatch.title}**\n\n📍 ${projectMatch.location}\n🏗️ ${projectMatch.developer}\n💰 ${projectMatch.price}\n📐 ${projectMatch.sizes}\n🏢 ${projectMatch.type}\n\n${projectMatch.description}\n\n👉 [View Project](/project/${projectMatch.slug})\n\nWould you like to schedule a viewing or get more details?`;
  }

  // Investment / ROI
  if (msg.includes("invest") || msg.includes("roi") || msg.includes("return") || msg.includes("rental")) {
    return "📈 **Investment Highlights:**\n\n• Dubai offers **5-8% rental yields** — among the highest globally\n• **0% property tax** and **0% income tax**\n• Strong capital appreciation in prime areas\n• Golden Visa eligibility for investments over AED 2M\n\nWould you like a personalized investment analysis for a specific project?";
  }

  // Contact / Viewing
  if (msg.includes("contact") || msg.includes("visit") || msg.includes("viewing") || msg.includes("appointment") || msg.includes("call")) {
    return "📞 **Get in Touch:**\n\n• 📧 Email: info@vedaainfratech.com\n• 📱 WhatsApp: Click the green button below\n• 🏢 Visit: [Contact Us](/contact)\n\nOr I can help you schedule a property viewing. Which project interests you?";
  }

  // Payment plan
  if (msg.includes("payment") || msg.includes("plan") || msg.includes("installment") || msg.includes("emi")) {
    return "💳 **Payment Plans Available:**\n\nMost of our projects offer flexible payment plans:\n• **Down payment**: 10-20%\n• **During construction**: 40-60%\n• **On handover**: 20-30%\n\nSome projects also offer **post-handover payment plans** of up to 3-5 years.\n\nWhich project's payment plan would you like to know about?";
  }

  // Default
  return "I'd be happy to help! I can assist you with:\n\n• 🏠 **Project details** — Ask about any property\n• 💰 **Pricing** — Get price ranges\n• 📍 **Locations** — Explore areas\n• 📈 **Investment advice** — ROI & market insights\n• 📅 **Schedule a viewing**\n\nJust ask me anything about Vedaa Infratech properties!";
}

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! 👋 Welcome to **Vedaa Infratech**. I'm your virtual property advisor. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Message = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const response = getAIResponse(trimmed);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  const renderContent = (text: string) => {
    // Simple markdown-like rendering
    return text.split("\n").map((line, i) => {
      let processed = line
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-primary underline">$1</a>');
      return (
        <span key={i} dangerouslySetInnerHTML={{ __html: processed }} className="block" />
      );
    });
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-24 right-6 z-50 w-14 h-14 rounded-full gold-gradient shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          open ? "rotate-0" : ""
        }`}
        aria-label="Toggle chat"
      >
        {open ? (
          <X className="w-6 h-6 text-primary-foreground" />
        ) : (
          <MessageCircle className="w-6 h-6 text-primary-foreground" />
        )}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-40 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[500px] max-h-[calc(100vh-12rem)] bg-card border border-border rounded-xl shadow-2xl flex flex-col overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="gold-gradient p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <Bot className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-primary-foreground text-sm">
                Vedaa Property Advisor
              </h4>
              <p className="text-primary-foreground/70 text-xs font-body">
                Online • Typically replies instantly
              </p>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-background">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-full gold-gradient flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-3.5 h-3.5 text-primary-foreground" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] px-3.5 py-2.5 rounded-lg text-sm font-body leading-relaxed ${
                    msg.role === "user"
                      ? "gold-gradient text-primary-foreground rounded-br-sm"
                      : "bg-muted text-foreground rounded-bl-sm"
                  }`}
                >
                  {renderContent(msg.content)}
                </div>
                {msg.role === "user" && (
                  <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="w-3.5 h-3.5 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2 items-start">
                <div className="w-7 h-7 rounded-full gold-gradient flex items-center justify-center flex-shrink-0">
                  <Bot className="w-3.5 h-3.5 text-primary-foreground" />
                </div>
                <div className="bg-muted px-4 py-3 rounded-lg rounded-bl-sm">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border bg-card">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about properties..."
                className="flex-1 px-3.5 py-2.5 bg-background border border-border rounded-lg text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center disabled:opacity-50 hover:scale-105 transition-transform"
                aria-label="Send message"
              >
                <Send className="w-4 h-4 text-primary-foreground" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
