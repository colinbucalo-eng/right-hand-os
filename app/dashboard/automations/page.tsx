import { ModulePageShell } from "@/components/layout/module-page-shell";
import { modulePages } from "@/lib/module-pages";

export default function AutomationsPage() {
  return <ModulePageShell config={modulePages.automations} />;
}
