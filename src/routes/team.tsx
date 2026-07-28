import { createFileRoute } from "@tanstack/react-router";
import { teamRedirect } from "@/lib/section-redirect";

export const Route = createFileRoute("/team")({
  component: teamRedirect,
});
