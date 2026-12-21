import { createFileRoute, redirect } from "@tanstack/react-router";
import { personalModule } from "@/lib/personal";

export const Route = createFileRoute("/wallet")({
  validateSearch: (s: Record<string, unknown>) => ({ module: personalModule(s["module"]) }),
  beforeLoad: () => { throw redirect({ to: "/download", replace: true }); },
});
