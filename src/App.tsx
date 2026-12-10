import { createElement } from "react";
import guide from "../public/faq-content.json";
import { useState, useEffect, useRef } from 'react';
import { I18nProvider } from './lib/i18n';
import { gsap, ScrollTrigger, useGSAP } from './lib/gsap';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/hero/Hero';
import ProofStrip from './components/sections/ProofStrip';
import AgencyStory from './components/sections/AgencyStory';
import Capabilities from './components/sections/Capabilities';
import Method from './components/sections/Method';
import Studio from './components/sections/Studio';
import Pricing from './components/sections/Pricing';
import LeadForm, { type LeadFormHandle } from './components/sections/LeadForm';
import AuroraVeil from './components/ambient/AuroraVeil';
import { AmbientProvider, MotionAtmosphere } from './components/ambient/DeferredAmbient';

function AppContent() {
  const [isLoaded, setIsLoaded] = useState(false);
  const leadForm = useRef<LeadFormHandle>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsLoaded(true);
    // The initial fragment can arrive before Vite has mounted the FAQ section.
    if (window.location.hash === '#help') {
      const frame = requestAnimationFrame(() => {
        document.getElementById('help')?.scrollIntoView({ behavior: 'instant' });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  useEffect(() => {
    let closed: HTMLDetailsElement[] = [];
    function beforePrint() {
      const details = document.querySelectorAll<HTMLDetailsElement>('main details:not([open])');
      for (const detail of details) {
        closed.push(detail);
        detail.open = true;
      }
    }
    function afterPrint() {
      closed.forEach(detail => { detail.open = false; });
      closed = [];
    }
    window.addEventListener('beforeprint', beforePrint);
    window.addEventListener('afterprint', afterPrint);
    return () => {
      window.removeEventListener('beforeprint', beforePrint);
      window.removeEventListener('afterprint', afterPrint);
    };
  }, []);

  useEffect(() => {
    // Web fonts and newly rendered sections can move downstream trigger positions.
    if (!mainRef.current) return;
    let frame = 0;
    const sizes = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    for (const section of mainRef.current.children) sizes.observe(section);
    return () => { sizes.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        canAnimate: '(prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 767px)',
      },
      (context) => {
        const { canAnimate, isMobile } = context.conditions || {};
        const sections = gsap.utils.toArray<HTMLElement>('main > section:not(#lead)');

        if (!canAnimate) {
          gsap.set(sections, { clearProps: 'all' });
          return;
        }

        sections.slice(1).forEach((section) => {
          gsap.fromTo(
            section,
            {
              y: isMobile ? 24 : 42,
            },
            {
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: section,
                start: 'top 88%',
                end: 'top 48%',
                scrub: 0.75,
              },
            }
          );
        });
      }
    );

    return () => mm.revert();
  }, { scope: mainRef });

  return (
    <div className={`app ${isLoaded ? 'loaded' : ''}`}>
      <a href="#main" className="skip-link">Skip to content</a>
      <AuroraVeil />
      <MotionAtmosphere />
      <Header />
      <main ref={mainRef} id="main" tabIndex={-1}>
        <Hero />
        <ProofStrip />
        <AgencyStory />
        <Capabilities />
        <Method />
        <section id="help" className="container site-help" aria-labelledby="help-title">
          <h2 id="help-title">Help with Faura Digital</h2>
          <div className="help-topics">
            {guide.entries.map(entry => (
              <details key={entry.id}>
                <summary>{entry.question}</summary>
                <p>{entry.answer}</p>
                <p>Source: {entry.sources.map((source, i) => (
                  <span key={source.id}>{i > 0 && " · "}<a href={source.anchor}>{source.heading}</a></span>
                ))}</p>
              </details>
            ))}
          </div>
          {createElement("faura-help", { "data-site": "digital" })}
        </section>
        {/* TODO(founders): Publish own projects as cases after MGS and VMS. Label any work samples approved after MGS as Example. */}
        <Studio onEnquire={path => leadForm.current?.selectPath(path)} />
        <Pricing onEnquire={offerName => leadForm.current?.selectOffer(offerName)} />
        <LeadForm ref={leadForm} />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AmbientProvider><AppContent /></AmbientProvider>
    </I18nProvider>
  );
}
