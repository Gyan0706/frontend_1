import { FormEvent, ReactNode } from "react";

interface ChatFormProps {
  className?: string;
  isPending: boolean;
  handleSubmit: (event: FormEvent) => void;
  children: (props: {
    files: File[];
    setFiles: (files: File[]) => void;
  }) => ReactNode;
}

export const ChatForm = ({ className, isPending, handleSubmit, children }: ChatFormProps) => {
  const files: File[] = [];
  const setFiles = (newFiles: File[]) => {};

  return (
    <form onSubmit={handleSubmit} className={className}>
      {children({ files, setFiles })}
    </form>
  );
};
