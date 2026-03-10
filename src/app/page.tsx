import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import LiveProjects from "@/components/LiveProjects";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SectionDivider from "@/components/SectionDivider";
import CursorGlow from "@/components/CursorGlow";
import CustomCursor from "@/components/CustomCursor";
import { fetchGitHubRepos } from "@/lib/github";

export default async function Home() {
  const repos = await fetchGitHubRepos();

  return (
    <>
      <CursorGlow />
      <CustomCursor />
      <Header />
      <main className="relative z-10">
        <Hero />
        <SectionDivider />
        <About />
        <SectionDivider />
        <Experience />
        <SectionDivider />
        <LiveProjects />
        <Projects repos={repos} />
        <SectionDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
