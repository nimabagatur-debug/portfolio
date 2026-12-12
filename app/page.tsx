import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Expertise } from "@/components/Expertise";
import { Topology } from "@/components/Topology";
import { Projects } from "@/components/Projects";
import { ToolkitTeaser } from "@/components/ToolkitTeaser";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <Topology />
        <Projects />
        <ToolkitTeaser />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
