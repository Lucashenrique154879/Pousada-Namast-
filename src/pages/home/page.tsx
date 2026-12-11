import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Nav from './components/Nav';
import Chapter from './components/Chapter';
import { Manifesto, Story, Gallery, SaoThome } from './components/Panels';
import ContactPanel from './components/ContactPanel';
import Footer from './components/Footer';
import useChapterEngine from '@/hooks/useChapterEngine';
import usePanelEffects from '@/hooks/usePanelEffects';

export default function Home() {
  useChapterEngine();
  usePanelEffects();
  const { state } = useLocation();

  useEffect(() => {
    const target = (state as { scrollTo?: string } | null)?.scrollTo;
    if (!target) return;
    const timer = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    }, 220);
    return () => window.clearTimeout(timer);
  }, [state]);

  return (
    <>
      <Nav />
      <main>
        <Chapter />
        <Manifesto />
        <Story />
        <Gallery />
        <SaoThome />
        <ContactPanel />
      </main>
      <Footer />
    </>
  );
}