import { createFileRoute } from "@tanstack/react-router";
import { contactRedirect } from "@/lib/section-redirect";

export const Route = createFileRoute("/contact")({
  component: contactRedirect,
});
