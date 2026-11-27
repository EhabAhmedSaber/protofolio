import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ArchitectureVisualizer } from './components/ArchitectureVisualizer';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { InteractiveResume } from './components/InteractiveResume';
import { TerminalEasterEgg } from './components/TerminalEasterEgg';

export const AppContent: React.FC = () => {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#07090e] text-slate-100 overflow-x-hidden">
      {/* Dynamic Animated Particle Canvas */}
      <ParticleCanvas />

      {/* Main Navigation Bar */}
      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onToggleTerminal={() => setTerminalOpen((prev) => !prev)}
      />

      {/* Hero Section with Interactive Phone Simulator */}
      <Hero
        onOpenResume={() => setResumeOpen(true)}
        onExploreProjects={scrollToProjects}
      />

      {/* Projects Showcase */}
      <Projects />

      {/* Interactive Clean Architecture Explorer */}
      <ArchitectureVisualizer />

      {/* Technical Skills Matrix */}
      <Skills />

      {/* Experience & Education Timeline */}
      <ExperienceTimeline />

      {/* Direct Contact Form & Channels */}
      <Contact />

      {/* Footer */}
      <Footer onToggleTerminal={() => setTerminalOpen((prev) => !prev)} />

      {/* Full-screen Printable Executive CV Modal */}
      <InteractiveResume
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      {/* Developer CLI Terminal Drawer */}
      <TerminalEasterEgg
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onOpenResume={() => {
          setTerminalOpen(false);
          setResumeOpen(true);
        }}
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
