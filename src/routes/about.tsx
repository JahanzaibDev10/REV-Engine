import { createFileRoute } from "@tanstack/react-router";
import { aboutRedirect } from "@/lib/section-redirect";

export const Route = createFileRoute("/about")({
  component: aboutRedirect,
});
