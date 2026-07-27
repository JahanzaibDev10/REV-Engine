import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About, Services, Process, Industries, Results, Testimonials, Founder } from "@/components/site/Sections";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-brand-ivory">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Process />
        <Industries />
        <Results />
        <Testimonials />
        <Founder />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
