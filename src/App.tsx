/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { Hero } from './components/Hero';
import { FeaturedSection } from './components/FeaturedSection';
import { ReelsSection } from './components/ReelsSection';
import { AboutSection } from './components/AboutSection';
import { ToolkitSection } from './components/ToolkitSection';
// import { SingleShotGradedSection } from './components/SingleShotGradedSection';
// import { CapturedStillsSection } from './components/CapturedStillsSection';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { ReelsExperienceModal } from './components/ReelsExperienceModal';
import { VerticalReelsFeedModal } from './components/VerticalReelsFeedModal';
import { StillsGalleryView } from './components/StillsGalleryView';
import { Project } from './data/projects';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // New UI Navigation Modes
  const [reelsModalOpen, setReelsModalOpen] = useState(false);
  const [reelsModalInitialId, setReelsModalInitialId] = useState<string | undefined>(undefined);
  const [portraitFeedOpen, setPortraitFeedOpen] = useState(false);
  const [portraitFeedInitialId, setPortraitFeedInitialId] = useState<string | undefined>(undefined);
  const [stillsGalleryOpen, setStillsGalleryOpen] = useState(false);
  const [stillsGalleryInitialId, setStillsGalleryInitialId] = useState<string | undefined>(undefined);

  // Smooth scroll to section
  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveSection(sectionId);
  };

  // IntersectionObserver to sync active nav state
  useEffect(() => {
    const sections = ['hero', 'featured', 'reels', 'about', 'tools', 'single-shots', 'captured-stills', 'contact'];
    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setActiveSection(id);
              }
            });
          },
          { rootMargin: '-30% 0px -60% 0px' }
        );
        observer.observe(el);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-[#f5f5f5] selection:bg-[#e50914] selection:text-white">
      {/* Fixed Left Sidebar (Desktop) */}
      <Sidebar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Content Area (Offset by sidebar on desktop) */}
      <div className="md:pl-20 lg:pl-64 flex flex-col min-h-screen">
        {/* Sticky Top Navigation with Profile Avatar */}
        <TopNav
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* 1. Cinematic Autoplay Landscape Hero (Videos 01 & 02) */}
        <main className="flex-1">
          <Hero
            onWatchShowreel={(project) => setSelectedProject(project)}
            onExploreWork={() => handleNavigate('reels')}
          />

          {/* 2. Featured Landscape Works (16:9) */}
          <FeaturedSection
            onSelectProject={(project) => setSelectedProject(project)}
          />

          {/* 3. Five Portrait Reels (9:16) */}
          <ReelsSection
            onSelectProject={(project) => {
              // Open vertical feed modal for smartphone/direct viewing
              setPortraitFeedInitialId(project.id);
              setPortraitFeedOpen(true);
            }}
            onOpenReelsFeed={(projectId) => {
              setPortraitFeedInitialId(projectId);
              setPortraitFeedOpen(true);
            }}
          />

          {/* 4. About Midhun R */}
          <AboutSection />

          {/* 5. Editing Tools & Disciplines */}
          <ToolkitSection />

          {/* 6. Single-Shot Color Graded Takes (Uncut Cinematography) */}
          {/* <SingleShotGradedSection
            onOpenReelsUI={(shotId) => {
              setReelsModalInitialId(shotId);
              setReelsModalOpen(true);
            }}
          /> */}

          {/* 7. Captured Stills (Cinematography Archive & High-Res Frames) */}
          {/* <CapturedStillsSection
            onOpenGalleryUI={(stillId) => {
              setStillsGalleryInitialId(stillId);
              setStillsGalleryOpen(true);
            }}
          /> */}

          {/* 8. Instagram Reels & Social Highlights */}
          <InstagramSection
            onSelectProject={(project) => setSelectedProject(project)}
          />

          {/* 9. Let's Work Together / Contact */}
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>

      {/* Cinematic Fullscreen Theater Modal */}
      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />

      {/* Full-Screen Instagram Reels Feed UI for Single-Shot Videos */}
      {reelsModalOpen && (
        <ReelsExperienceModal
          initialShotId={reelsModalInitialId}
          onClose={() => setReelsModalOpen(false)}
        />
      )}

      {/* Full-Screen Vertical Reels Feed for Portrait Reels (Smartphone Scroll UI) */}
      {portraitFeedOpen && (
        <VerticalReelsFeedModal
          initialProjectId={portraitFeedInitialId}
          onClose={() => setPortraitFeedOpen(false)}
        />
      )}

      {/* Full Exhibition Gallery UI for Captured Stills with Captions & Lens Specs */}
      {stillsGalleryOpen && (
        <StillsGalleryView
          initialStillId={stillsGalleryInitialId}
          onClose={() => setStillsGalleryOpen(false)}
        />
      )}
    </div>
  );
}
