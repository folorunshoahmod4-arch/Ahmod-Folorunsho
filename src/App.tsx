import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { VideoLightbox } from './components/VideoLightbox';
import { WorkGallery } from './components/WorkGallery';
import { VIDEO_PROJECTS, type VideoProject } from './data/portfolio';
import { getAdjacentProject } from './utils/portfolioLogic';

export default function App() {
  const [activeProject, setActiveProject] = useState<VideoProject | null>(null);
  const [briefPrefill, setBriefPrefill] = useState<{
    videoType: string;
    referenceTitle: string;
  } | null>(null);

  const featuredProject =
    VIDEO_PROJECTS.find((project) => project.id === 'personal-ai-podcast') ??
    VIDEO_PROJECTS[0];

  const activeIndex = activeProject
    ? VIDEO_PROJECTS.findIndex((p) => p.id === activeProject.id)
    : -1;

  function handleNavigateLightbox(direction: 'prev' | 'next') {
    if (!activeProject) return;
    const next = getAdjacentProject(VIDEO_PROJECTS, activeProject.id, direction);
    if (next) {
      setActiveProject(next);
    }
  }

  function handleRequestSimilar(project: VideoProject) {
    setBriefPrefill({
      videoType: project.category,
      referenceTitle: project.title,
    });
    setActiveProject(null);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className="min-h-screen bg-[#08080A] text-[#F5F3EF]">
      <Navbar />
      <main>
        <HeroSection
          featuredProject={featuredProject}
          onPlayProject={setActiveProject}
        />
        <WorkGallery
          projects={VIDEO_PROJECTS}
          onSelectProject={setActiveProject}
        />
        <ServicesSection />
        <AboutSection />
        <ContactSection
          prefillVideoType={briefPrefill?.videoType}
          prefillReference={briefPrefill?.referenceTitle}
        />
      </main>
      <Footer />

      <VideoLightbox
        project={activeProject}
        totalProjects={VIDEO_PROJECTS.length}
        currentIndex={activeIndex}
        onClose={() => setActiveProject(null)}
        onNavigate={handleNavigateLightbox}
        onRequestSimilar={handleRequestSimilar}
      />
    </div>
  );
}
