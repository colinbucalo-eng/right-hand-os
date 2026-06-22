import { ModulePageShell } from "@/components/layout/module-page-shell";
import { modulePages } from "@/lib/module-pages";

export default function MarketingPage() {
  return <ModulePageShell config={modulePages.marketing} />;
}
