import { createContext, useContext, useState, type ReactNode } from "react";

// The host keys this provider by question lifetime. Changing presentation
// remounts the view but never sends work to a world, browser store or API.
function useDraft(lifetime: string) {
  const [previous, setPrevious] = useState(lifetime);
  const [answer, setAnswer] = useState("");
  const [lines, setLines] = useState<string[]>([]);
  const [bounds, setBounds] = useState<string>();
  const [type, setType] = useState(false);
  const [text, setText] = useState("");
  if (previous !== lifetime) {
    setPrevious(lifetime);
    setAnswer("");
    setLines([]);
    setBounds(undefined);
    setType(false);
    setText("");
  }
  return {
    answer,
    setAnswer,
    lines,
    setLines,
    bounds,
    setBounds,
    type,
    setType,
    text,
    setText,
  };
}
const Work = createContext<ReturnType<typeof useDraft> | null>(null);
export function WorkProvider({
  children,
  lifetime = "",
}: {
  children: ReactNode;
  lifetime?: string;
}) {
  const draft = useDraft(lifetime);
  return <Work.Provider value={draft}>{children}</Work.Provider>;
}
export function useWork() {
  const value = useContext(Work);
  if (!value) throw Error("Missing exercise provider");
  return value;
}
