import { ModulePageShell } from "@/components/layout/module-page-shell";
import { modulePages } from "@/lib/module-pages";

export default function AIAssistantPage() {
  return <ModulePageShell config={modulePages["ai-assistant"]} />;
}
