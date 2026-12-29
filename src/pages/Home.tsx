import { useState, useEffect } from "react";
import { useLocation } from "react-router";
import Navbar from "../components/Navbar";
import IntroSection from "../sections/IntroSection";
import WorkSection from "../sections/WorkSection";
import StackSection from "../sections/StackSection";
import ContactSection from "../sections/ContactSection";
import Footer from "../components/Footer";

export default function Home() {
  const [activeSection, setActiveSection] = useState("");
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [hash]);

  useEffect(() => {
    const sectionIds = ["projects", "stack", "contact"];

    const handleScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        setActiveSection("contact");
        return;
      }

      const scrollPosition = window.scrollY + 180;
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            return;
          }
        }
      }

      if (window.scrollY < 180) {
        setActiveSection("");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="top" className="min-h-screen">
      <Navbar activeSection={activeSection} />

      <main id="main-content" tabIndex={-1} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <IntroSection />
        <WorkSection />
        <StackSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}
