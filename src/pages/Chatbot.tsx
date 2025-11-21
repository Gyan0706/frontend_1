import { useRef, useState, useEffect } from "react";
import { transcribeAudio } from "@/lib/utils/audio";
import { ChatForm } from "@/components/ui/ChatForm";
import { MessageInput } from "@/components/ui/MessageInput";
import { MessageList } from "@/components/ui/MessageList";
import { PromptSuggestions } from "@/components/ui/PromptSuggestions";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function Chatbot() {
  const [value, setValue] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [messages, setMessages] = useState<Array<{ id: string; role: "user" | "assistant"; content: string }>>([]);
  const timeout = useRef<NodeJS.Timeout | null>(null);
  const messageListRef = useRef<HTMLDivElement>(null);

  const cancelTimeout = () => {
    if (timeout.current) {
      clearTimeout(timeout.current);
    }
  };

  useEffect(() => {
    if (messageListRef.current) {
      messageListRef.current.scrollTo({
        top: messageListRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isGenerating]);

  const sendMessageToAgent = async (updatedMessages: typeof messages) => {
    setIsGenerating(true);
    try {
      // Simulated response for demo purposes
      // In production, replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return "I'm a demo chatbot. In production, this would connect to your cooking assistant API to provide personalized recipe suggestions, meal planning advice, and inventory management tips based on your preferences.";
    } catch (error) {
      console.error("Error calling API:", error);
      return "Sorry, something went wrong.";
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!value.trim()) return;

    const userMessage = { id: Date.now().toString(), role: "user" as const, content: value };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setValue("");

    const reply = await sendMessageToAgent(updatedMessages);
    const botMessage = { id: (Date.now() + 1).toString(), role: "assistant" as const, content: reply };
    setMessages((prev) => [...prev, botMessage]);
  };

  const appendPrompt = async (message: { id: string; role: "user"; content: string }) => {
    const updatedMessages = [...messages, message];
    setMessages(updatedMessages);

    const reply = await sendMessageToAgent(updatedMessages);
    const botMessage = { id: (Date.now() + 1).toString(), role: "assistant" as const, content: reply };
    setMessages((prev) => [...prev, botMessage]);
  };

  const suggestions = [
    "Suggest me a vegetarian dinner.",
    "How to make pancakes quickly?",
    "Share a healthy smoothie recipe.",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link to="/">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card/80 backdrop-blur-sm rounded-2xl border border-border/50 p-6 min-h-[calc(100vh-12rem)]">
            <h1 className="text-3xl font-bold text-foreground mb-6 text-center">
              Your Cooking Assistant
            </h1>

            <PromptSuggestions
              label="Try these prompts"
              append={appendPrompt}
              suggestions={suggestions}
            />

            <div
              ref={messageListRef}
              className="mb-6 overflow-y-auto"
              style={{ maxHeight: "60vh" }}
            >
              <MessageList messages={messages} isTyping={isGenerating} />
            </div>

            <ChatForm
              className="w-full"
              isPending={false}
              handleSubmit={handleSubmit}
            >
              {({ files, setFiles }) => (
                <MessageInput
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                  allowAttachments
                  files={files}
                  setFiles={setFiles}
                  stop={() => {
                    setIsGenerating(false);
                    cancelTimeout();
                  }}
                  isGenerating={isGenerating}
                  transcribeAudio={transcribeAudio}
                />
              )}
            </ChatForm>
          </div>
        </div>
      </div>
    </div>
  );
}
