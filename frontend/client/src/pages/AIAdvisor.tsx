import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { ArrowLeft, Send, Loader2, Lightbulb, MessageCircle } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function AIAdvisor() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Habari! I'm MaliBot, your AI financial advisor. I'm here to help you make smart investment decisions for your chama. Ask me anything about savings, investments, or financial planning!",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chatMutation = trpc.ai.chat.useMutation({
    onSuccess: (data) => {
      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: data.reply,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    },
    onError: (error) => {
      toast.error("Failed to get response from MaliBot");
      setIsLoading(false);
    },
  });

  const { data: insights } = trpc.ai.getInsights.useQuery({}, {
    enabled: isAuthenticated,
  });

  if (!isAuthenticated) {
    navigate("/");
    return null;
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    await chatMutation.mutateAsync({ message: inputValue });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Button variant="outline" onClick={() => navigate("/dashboard")} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold text-slate-900">MaliBot - AI Financial Advisor</h1>
          <p className="text-slate-600 mt-1">Get personalized financial advice and investment recommendations</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1 flex gap-8">
        {/* Chat Section */}
        <div className="flex-1 flex flex-col">
          <Card className="flex-1 flex flex-col">
            <CardHeader className="border-b border-slate-200">
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-teal-600" />
                Chat with MaliBot
              </CardTitle>
              <CardDescription>Ask questions about investments, savings, and financial planning</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col p-0">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                        message.role === "user"
                          ? "bg-teal-600 text-white rounded-br-none"
                          : "bg-slate-100 text-slate-900 rounded-bl-none"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.role === "user" ? "text-teal-100" : "text-slate-500"
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString("en-KE", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-100 text-slate-900 px-4 py-3 rounded-lg rounded-bl-none">
                      <Loader2 className="h-4 w-4 animate-spin" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-slate-200 p-4">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <Input
                    placeholder="Ask me anything about investments..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    disabled={isLoading}
                  />
                  <Button
                    type="submit"
                    className="bg-teal-600 hover:bg-teal-700"
                    disabled={isLoading || !inputValue.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-80 space-y-6">
          {/* Quick Questions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                "What's the best investment for my chama?",
                "How do T-bills work?",
                "What's a good savings rate?",
                "How can I diversify my investments?",
              ].map((question, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInputValue(question);
                    setTimeout(() => {
                      const form = document.querySelector("form");
                      form?.dispatchEvent(
                        new Event("submit", { bubbles: true, cancelable: true })
                      );
                    }, 0);
                  }}
                  className="w-full text-left text-sm p-3 rounded border border-slate-200 hover:bg-slate-50 transition"
                >
                  {question}
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Recent Insights */}
          {insights && insights.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-amber-500" />
                  Your Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {insights.slice(0, 3).map((insight) => (
                  <div key={insight.id} className="text-sm p-3 bg-slate-50 rounded border border-slate-200">
                    <p className="font-medium text-slate-900">{insight.title}</p>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{insight.content}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Tips */}
          <Card className="bg-teal-50 border-teal-200">
            <CardHeader>
              <CardTitle className="text-base">Tips</CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2 text-teal-900">
              <p>• Be specific about your chama's goals</p>
              <p>• Ask about risk management strategies</p>
              <p>• Inquire about market trends</p>
              <p>• Request personalized recommendations</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

