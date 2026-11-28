import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import LeadershipProjects from "@/components/LeadershipProjects";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Languages from "@/components/Languages";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <LeadershipProjects />
      <Skills />
      <Projects />
      <Education />
      <Languages />
      <Contact />
      
      <footer className="border-t border-border px-6 py-8">
        <p className="container mx-auto max-w-7xl font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
          © {new Date().getFullYear()} Carolene Raja Singh. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Index;
