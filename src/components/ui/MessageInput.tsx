import { ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Paperclip, Mic, Send, Square } from "lucide-react";

interface MessageInputProps {
  value: string;
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  allowAttachments?: boolean;
  files?: File[];
  setFiles?: (files: File[]) => void;
  stop?: () => void;
  isGenerating?: boolean;
  transcribeAudio?: (blob: Blob) => Promise<string>;
}

export const MessageInput = ({
  value,
  onChange,
  allowAttachments,
  files,
  setFiles,
  stop,
  isGenerating,
  transcribeAudio,
}: MessageInputProps) => {
  return (
    <div className="flex gap-2 items-end p-4 bg-card/80 backdrop-blur-sm rounded-lg border border-border/50">
      {allowAttachments && (
        <Button type="button" size="icon" variant="ghost">
          <Paperclip className="w-5 h-5" />
        </Button>
      )}
      
      <Textarea
        value={value}
        onChange={onChange}
        placeholder="Type your message..."
        className="min-h-[60px] resize-none bg-background/50"
        rows={2}
      />

      {transcribeAudio && (
        <Button type="button" size="icon" variant="ghost">
          <Mic className="w-5 h-5" />
        </Button>
      )}

      {isGenerating ? (
        <Button type="button" size="icon" onClick={stop} variant="destructive">
          <Square className="w-5 h-5" />
        </Button>
      ) : (
        <Button type="submit" size="icon" className="bg-gradient-to-r from-primary to-primary-glow">
          <Send className="w-5 h-5" />
        </Button>
      )}
    </div>
  );
};
