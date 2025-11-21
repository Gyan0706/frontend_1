import { Button } from "@/components/ui/button";

interface PromptSuggestionsProps {
  label: string;
  append: (message: { id: string; role: "user"; content: string }) => void;
  suggestions: string[];
}

export const PromptSuggestions = ({ label, append, suggestions }: PromptSuggestionsProps) => {
  return (
    <div className="mb-6">
      <p className="text-sm text-muted-foreground mb-3">{label}</p>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <Button
            key={index}
            variant="outline"
            size="sm"
            onClick={() =>
              append({
                id: Date.now().toString(),
                role: "user",
                content: suggestion,
              })
            }
            className="border-primary/50 hover:bg-primary hover:text-primary-foreground"
          >
            {suggestion}
          </Button>
        ))}
      </div>
    </div>
  );
};
