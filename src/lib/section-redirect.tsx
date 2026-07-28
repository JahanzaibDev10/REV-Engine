import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

function createSectionRedirect(sectionId: string) {
  return function SectionRedirect() {
    useEffect(() => {
      window.location.replace(sectionId ? `/#${sectionId}` : "/");
    }, []);
    return null;
  };
}

export const aboutRedirect = createSectionRedirect("about");
export const teamRedirect = createSectionRedirect("team");
export const solutionsRedirect = createSectionRedirect("revenue-portfolio");
export const industriesRedirect = createSectionRedirect("industries");
export const howItWorksRedirect = createSectionRedirect("how-it-works");
export const contactRedirect = createSectionRedirect("contact");

export function createRedirectRoute(path: string, sectionId: string) {
  return createFileRoute(path)({
    component: createSectionRedirect(sectionId),
  });
}
