import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  CV_RELEASE_URL,
  portfolioContent,
  type Language,
} from './data/portfolioContent';
import { DynamicBackground } from './components/ps5/DynamicBackground';
import { TopBar } from './components/ps5/TopBar';
import { HomeStage } from './components/ps5/HomeStage';
import { ProjectCinematicModal } from './components/ps5/ProjectCinematicModal';
import { SideRail } from './components/ps5/SideRail';
import { AboutSection } from './components/sections/AboutSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { OpenSourceSection } from './components/sections/OpenSourceSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { ContactSection } from './components/sections/ContactSection';
import { FooterSection } from './components/sections/FooterSection';

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [languageChanging, setLanguageChanging] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cvError, setCvError] = useState(false);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [cinematicOpen, setCinematicOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');

  const t = portfolioContent[language];
  const isArabic = language === 'ar';
  const projects = t.work.projects;
  const activeProject = projects[activeProjectIndex] ?? projects[0];

  const toggleLanguage = () => {
    setLanguageChanging(true);
    setLanguage((current) => (current === 'ar' ? 'en' : 'ar'));
    window.setTimeout(() => setLanguageChanging(false), 560);
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
    document.title = isArabic
      ? 'وليد العديني — مهندس Backend'
      : 'Waleed Alodiny — Backend Engineer';
  }, [language, isArabic]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-spy]'));
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection((visible.target as HTMLElement).id);
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: [0.05, 0.2, 0.45] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const downloadCv = () => {
    setCvError(false);
    if (!CV_RELEASE_URL) {
      setCvError(true);
      return;
    }
    const link = document.createElement('a');
    link.href = CV_RELEASE_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const moveProject = useCallback(
    (direction: number) => {
      setActiveProjectIndex((current) => (current + direction + projects.length) % projects.length);
    },
    [projects.length],
  );

  const launchProject = useCallback((index: number) => {
    setActiveProjectIndex(index);
    setCinematicOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={languageChanging ? 'site-shell language-transition' : 'site-shell'}
        dir={isArabic ? 'rtl' : 'ltr'}
        lang={language}
      >
        <DynamicBackground theme={activeProject.theme} projectKey={activeProject.id} />

        <TopBar
          nav={t.nav}
          activeSection={activeSection}
          language={language}
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((open) => !open)}
          onCloseMenu={() => setMenuOpen(false)}
          onToggleLanguage={toggleLanguage}
          onDownloadCv={downloadCv}
        />

        <main>
          <HomeStage
            locale={t}
            language={language}
            activeProjectIndex={activeProjectIndex}
            cvError={cvError}
            onSelectProject={setActiveProjectIndex}
            onMoveProject={moveProject}
            onLaunchProject={launchProject}
            onDownloadCv={downloadCv}
          />

          <AboutSection locale={t} isArabic={isArabic} />

          <ProjectsSection
            locale={t}
            isArabic={isArabic}
            activeProjectIndex={activeProjectIndex}
            onSelectProject={setActiveProjectIndex}
            onMoveProject={moveProject}
            onLaunchProject={launchProject}
          />

          <OpenSourceSection locale={t} isArabic={isArabic} />

          <ExperienceSection locale={t} isArabic={isArabic} />

          <SkillsSection locale={t} isArabic={isArabic} />

          <ServicesSection locale={t} isArabic={isArabic} />

          <ContactSection locale={t} isArabic={isArabic} />
        </main>

        <FooterSection locale={t} />

        <SideRail activeSection={activeSection} isArabic={isArabic} />

        <ProjectCinematicModal
          isOpen={cinematicOpen}
          locale={t}
          isArabic={isArabic}
          activeProjectIndex={activeProjectIndex}
          onClose={() => setCinematicOpen(false)}
          onMoveProject={moveProject}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
