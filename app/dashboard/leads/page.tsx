import { ModulePageShell } from "@/components/layout/module-page-shell";
import { modulePages } from "@/lib/module-pages";

export default function LeadsPage() {
  return <ModulePageShell config={modulePages.leads} />;
}
