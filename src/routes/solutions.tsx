import { createFileRoute } from "@tanstack/react-router";
import { solutionsRedirect } from "@/lib/section-redirect";

export const Route = createFileRoute("/solutions")({
  component: solutionsRedirect,
});
