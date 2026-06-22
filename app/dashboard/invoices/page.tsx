import { ModulePageShell } from "@/components/layout/module-page-shell";
import { modulePages } from "@/lib/module-pages";

export default function InvoicesPage() {
  return <ModulePageShell config={modulePages.invoices} />;
}
