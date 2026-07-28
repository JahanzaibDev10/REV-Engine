import { createFileRoute } from "@tanstack/react-router";
import { industriesRedirect } from "@/lib/section-redirect";

export const Route = createFileRoute("/industries")({
  component: industriesRedirect,
});
