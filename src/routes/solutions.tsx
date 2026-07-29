import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

function SolutionsRedirect() {
  useEffect(() => {
    window.location.replace("/services");
  }, []);
  return null;
}

export const Route = createFileRoute("/solutions")({
  component: SolutionsRedirect,
});
