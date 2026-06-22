import { ModulePageShell } from "@/components/layout/module-page-shell";
import { modulePages } from "@/lib/module-pages";

export default function QuotesPage() {
  return <ModulePageShell config={modulePages.quotes} />;
}
