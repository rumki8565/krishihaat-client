import type { Metadata } from "next";
import { AssistantView } from "@/components/assistant/assistant-view";

export const metadata: Metadata = { title: "AI Assistant" };

export default function AiAssistantPage(): React.JSX.Element {
  return <AssistantView />;
}
