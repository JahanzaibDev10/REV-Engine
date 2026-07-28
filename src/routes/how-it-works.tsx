import { createFileRoute } from "@tanstack/react-router";
import { howItWorksRedirect } from "@/lib/section-redirect";

export const Route = createFileRoute("/how-it-works")({
  component: howItWorksRedirect,
});
