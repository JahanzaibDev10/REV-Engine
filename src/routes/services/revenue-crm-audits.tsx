import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

/** Legacy service URL - redirects to the services overview. */
export const Route = createFileRoute("/services/revenue-crm-audits")({
  component: LegacyServiceRedirect,
});

function LegacyServiceRedirect() {
  useEffect(() => {
    window.location.replace("/services");
  }, []);
  return null;
}
