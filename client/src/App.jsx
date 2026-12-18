import { lazy, Suspense, useState } from "react";
import About from "./components/About";
import AIAssistant from "./components/ai-assistant";
import Contact from "./components/Contact";
import CustomCursor from "./components/CustomCursor";
import EngineeringApproach from "./components/EngineeringApproach";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

const ResumeModal = lazy(() => import("./components/ResumeModal"));

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-base text-editorial-primary selection:bg-accent-violet/30 selection:text-white relative">
      <Header onOpenResume={() => setIsResumeOpen(true)} />
      <main id="main-content" className="overflow-x-hidden">
        <HeroSection onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <EngineeringApproach />
        <Contact onOpenResume={() => setIsResumeOpen(true)} />
      </main>
      <Footer />
      <AIAssistant />
      <CustomCursor />
      {isResumeOpen && (
        <Suspense fallback={null}>
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
