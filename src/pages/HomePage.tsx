import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteContent } from '../data/siteContent';
import { playSpatialClick, spatialState } from '../hooks/useSpatialMotion';
import { usePageMeta } from '../hooks/usePageMeta';
import { useTheme } from '../hooks/useTheme';
import { ArrowRightIcon, CheckIcon, CopyIcon } from '../components/Icons';
import { DeckStage } from '../components/DeckStage';
import { DecodeText } from '../components/DecodeText';
import { ModuleRack } from '../components/ModuleRack';
import { SmartRouter } from '../components/SmartRouter';
import { TimelineEditor } from '../components/TimelineEditor';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (path: string, originEl?: HTMLElement | null) => void;
}

const MANIFESTO_WORDS =
  'ORVILO designs dependable business software, human-accountable AI tools, and original motion craft under one engineering roof — giving growing shops, campuses, and developer teams practical tools without unnecessary noise.'.split(
    ' '
  );

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  usePageMeta({
    title: 'ORVILO — Software. Intelligence. Creativity.',
    description: `${siteContent.brand.positioning} ${siteContent.brand.statement}`,
    path: '/',
  });

  const { reduceMotion, soundEnabled } = useTheme();
  const [activeBayIdx, setActiveBayIdx] = useState(0);
  const [copiedKey, setCopiedKey] = useState<'official' | 'owner' | null>(null);
  const [manifestoRatio, setManifestoRatio] = useState(1);

  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const manifestoRef = useRef<HTMLElement>(null);
  const deckSectionRef = useRef<HTMLElement>(null);

  // Unbounded weight-axis animation (400 -> 800) with scroll
  useEffect(() => {
    const el = heroTitleRef.current;
    if (!el || reduceMotion) return;
    let raf = 0;
    const syncWeight = () => {
      const wght = Math.round(440 + Math.min(1, spatialState.scrollY / 480) * 340);
      el.style.setProperty('--unbounded-wght', String(wght));
      raf = requestAnimationFrame(syncWeight);
    };
    raf = requestAnimationFrame(syncWeight);
    return () => cancelAnimationFrame(raf);
  }, [reduceMotion]);

  // Scrubbed Manifesto reveal + Pinned Launch Deck on desktop >=960px
  useEffect(() => {
    if (reduceMotion) {
      setManifestoRatio(1);
      return;
    }

    const mm = gsap.matchMedia();

    if (manifestoRef.current) {
      ScrollTrigger.create({
        trigger: manifestoRef.current,
        start: 'top 78%',
        end: 'bottom 45%',
        scrub: true,
        onUpdate: (self) => setManifestoRatio(self.progress),
      });
    }

    mm.add('(min-width: 960px)', () => {
      if (deckSectionRef.current) {
        ScrollTrigger.create({
          trigger: deckSectionRef.current,
          start: 'top top',
          end: '+=2200',
          pin: true,
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            setActiveBayIdx(p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 2 : 3);
          },
        });
      }
    });

    return () => {
      mm.revert();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [reduceMotion]);

  const copyEmail = async (addr: string, key: 'official' | 'owner') => {
    playSpatialClick(soundEnabled, 660);
    try {
      await navigator.clipboard.writeText(addr);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      window.location.href = `mailto:${addr}`;
    }
  };

  return (
    <div className="spatial-layer">
      {/* =====================================================================
          [1] HERO — LOW HORIZON CAMERA OVER ORVILO FIELD
          ===================================================================== */}
      <section
        aria-label="Hero overview"
        className="surface-translucent"
        style={{
          minHeight: '96svh',
          paddingTop: 'clamp(7.5rem, 13vh, 9.5rem)',
          paddingBottom: 'clamp(3.25rem, 6vw, 4.5rem)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--line)',
        }}
      >
        <div className="container" style={{ marginBlock: 'auto' }}>
          {/* Distant HUD Station Markers */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.85rem',
              marginBottom: '1.6rem',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {['SOFTWARE', 'INTELLIGENCE', 'CREATIVITY'].map((station, i) => (
                <span
                  key={station}
                  className="hud-label"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    padding: '0.24rem 0.55rem',
                    borderRadius: 'var(--radius)',
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--line-strong)',
                    color: i === 0 ? 'var(--accent-text)' : 'var(--ink)',
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'var(--accent)' }} />
                  <DecodeText text={station} />
                </span>
              ))}
            </div>

            <span className="hud-label" style={{ color: 'var(--muted)' }}>
              {siteContent.brand.location}
            </span>
          </div>

          {/* Unbounded Sentence-Case Headline */}
          <h1 ref={heroTitleRef} className="display-title">
            Building <span className="emphasis">Intelligent</span> Software. Creating{' '}
            <span className="emphasis">What&apos;s Next.</span>
          </h1>

          <p style={{ margin: '1.5rem 0 0', maxWidth: '58ch', color: 'var(--muted)', fontSize: '1.08rem' }}>
            ORVILO builds business management software, AI-powered products and digital experiences that help businesses and people move forward.
          </p>

          {/* Primary CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.75rem' }}>
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                playSpatialClick(soundEnabled, 600);
                onNavigate('/products', e.currentTarget);
              }}
              data-cursor="OPEN"
              className="os-btn os-btn--primary"
            >
              <span>Explore Our Products</span>
              <span className="os-btn__arrow">
                <ArrowRightIcon size={13} />
              </span>
            </a>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                playSpatialClick(soundEnabled, 540);
                onNavigate('/contact', e.currentTarget);
              }}
              data-cursor="OPEN"
              className="os-btn os-btn--outline bracket-box"
            >
              <span>Contact ORVILO</span>
              <span className="os-btn__arrow">
                <ArrowRightIcon size={13} />
              </span>
            </a>
          </div>

          {/* Smart Router Prompt Bar */}
          <div style={{ marginTop: '2rem' }}>
            <SmartRouter onNavigate={onNavigate} />
          </div>
        </div>

        {/* Bottom Mono Ticker & Scroll Telemetry Cue */}
        <div
          className="container"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            paddingTop: '2rem',
            borderTop: '1px solid var(--line)',
            marginTop: '2rem',
          }}
        >
          <div className="hud-label" style={{ color: 'var(--muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            SOFTWARE // INTELLIGENCE // CREATIVITY // TECHNOLOGY THAT MOVES BUSINESSES FORWARD
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
            <span className="hud-label" style={{ color: 'var(--accent-text)' }}>
              SCROLL TO FLY
            </span>
            <span aria-hidden="true" style={{ width: 2, height: 18, backgroundColor: 'var(--accent)', display: 'inline-block' }} />
          </div>
        </div>
      </section>

      {/* =====================================================================
          [2] MANIFESTO — SCRUBBED RIDGELINE STATEMENT
          ===================================================================== */}
      <section ref={manifestoRef} aria-label="Who we are" className="surface-1 section-pad">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            <div>
              <div className="hud-label" style={{ color: 'var(--accent-text)' }}>
                <DecodeText text="[00] WHO WE ARE" />
              </div>
              <p className="hud-label" style={{ color: 'var(--muted)', marginTop: '0.6rem' }}>
                {siteContent.brand.positioning}
              </p>
            </div>

            <div style={{ gridColumn: 'span 2' }}>
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 300,
                  fontSize: 'clamp(1.35rem, 2.7vw, 2.25rem)',
                  lineHeight: 1.32,
                  margin: 0,
                }}
              >
                {MANIFESTO_WORDS.map((word, idx) => {
                  const revealed = idx / MANIFESTO_WORDS.length <= Math.max(0.22, manifestoRatio);
                  const clean = word.toLowerCase().replace(/[.,—]/g, '');
                  const isKey = clean === 'software' || clean === 'intelligence' || clean === 'motion' || clean === 'ai';
                  return (
                    <span
                      key={`${word}-${idx}`}
                      style={{
                        opacity: revealed ? 1 : 0.25,
                        color: isKey ? 'var(--accent-text)' : 'var(--ink)',
                        fontWeight: isKey ? 700 : 300,
                        textDecoration: isKey ? 'underline' : 'none',
                        textDecorationColor: isKey ? 'var(--accent)' : undefined,
                        textUnderlineOffset: '0.18em',
                        transition: 'opacity 0.2s ease',
                      }}
                    >
                      {word}{' '}
                    </span>
                  );
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          [3] SERVICES — MODULE BAY (01–06 WITH LIVE CANVAS VISUALS)
          ===================================================================== */}
      <section aria-label="Services module bay" className="surface-bg section-pad">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1rem',
              marginBottom: '2.25rem',
            }}
          >
            <div>
              <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.55rem' }}>
                <DecodeText text="[03] MODULE BAY // THREE DISCIPLINES · SIX SERVICES" />
              </div>
              <h2 className="h1-title">Engineering &amp; studio modules.</h2>
            </div>

            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services', e.currentTarget);
              }}
              data-cursor="OPEN"
              className="os-btn os-btn--outline"
            >
              <span>All Services</span>
              <span className="os-btn__arrow">
                <ArrowRightIcon size={13} />
              </span>
            </a>
          </div>

          <ModuleRack onNavigate={onNavigate} />
        </div>
      </section>

      {/* =====================================================================
          [4] PRODUCTS — LAUNCH DECK (PINNED RUNWAY WITH REAL SCREENSHOTS)
          ===================================================================== */}
      <section ref={deckSectionRef} aria-label="Products launch deck" className="surface-2 section-pad">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            <div>
              <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.55rem' }}>
                <DecodeText text="[04] LAUNCH DECK // FOUR CONFIRMED PRODUCTS" />
              </div>
              <h2 className="h1-title">Live systems, preview &amp; source.</h2>
            </div>

            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/products', e.currentTarget);
              }}
              data-cursor="OPEN"
              className="os-btn os-btn--outline"
            >
              <span>Full Products Index</span>
              <span className="os-btn__arrow">
                <ArrowRightIcon size={13} />
              </span>
            </a>
          </div>

          <DeckStage activeIdx={activeBayIdx} onSelect={setActiveBayIdx} onNavigate={onNavigate} />
        </div>
      </section>

      {/* =====================================================================
          [5] CREATIVE STUDIO — NON-LINEAR TIMELINE EDITOR
          ===================================================================== */}
      <section aria-label="Creative studio timeline" className="surface-bg section-pad">
        <div className="container">
          <div style={{ marginBottom: '2rem' }}>
            <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.55rem' }}>
              <DecodeText text={siteContent.creativeTimeline.tag} />
            </div>
            <h2 className="h1-title">{siteContent.creativeTimeline.title}</h2>
          </div>

          <TimelineEditor />
        </div>
      </section>

      {/* =====================================================================
          [6] WHY ORVILO — FOUR STATEMENTS + MICRO-DIAGRAMS
          ===================================================================== */}
      <section aria-label="Why ORVILO" className="surface-1 section-pad">
        <div className="container">
          <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.55rem' }}>
            <DecodeText text="[06] ARCHITECTURE PRINCIPLES // WHY ORVILO" />
          </div>
          <h2 className="h1-title" style={{ marginBottom: '2.25rem' }}>
            Built for clarity &amp; real work.
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
            {siteContent.principles.map((p) => (
              <div key={p.number} className="os-panel bracket-box" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span className="hud-label" style={{ color: 'var(--accent-text)' }}>
                    [{p.number}]
                  </span>
                  <span className="hud-label" style={{ color: 'var(--muted)', fontSize: '10px' }}>
                    ILLUSTRATION
                  </span>
                </div>

                {/* Minimal architectural SVG micro-diagram */}
                <svg viewBox="0 0 180 34" width="180" height="34" fill="none" aria-hidden="true" style={{ marginBottom: '0.9rem' }}>
                  {p.icon === 'grid' && (
                    <>
                      <rect x="2" y="8" width="36" height="18" rx="3" stroke="var(--accent)" strokeWidth="1.5" />
                      <line x1="38" y1="17" x2="72" y2="17" stroke="var(--ink)" strokeWidth="1.4" />
                      <rect x="72" y="8" width="36" height="18" rx="3" stroke="var(--ink)" strokeWidth="1.4" />
                      <line x1="108" y1="17" x2="142" y2="17" stroke="var(--accent-3)" strokeWidth="1.4" />
                      <circle cx="152" cy="17" r="7" stroke="var(--accent)" strokeWidth="1.5" />
                    </>
                  )}
                  {p.icon === 'node' && (
                    <>
                      <circle cx="18" cy="17" r="7" stroke="var(--ink)" strokeWidth="1.4" />
                      <line x1="25" y1="17" x2="76" y2="17" stroke="var(--accent)" strokeWidth="1.5" />
                      <rect x="76" y="7" width="36" height="20" rx="3" stroke="var(--accent)" strokeWidth="1.6" />
                      <line x1="112" y1="17" x2="152" y2="17" stroke="var(--ink)" strokeWidth="1.4" />
                      <circle cx="160" cy="17" r="6" fill="var(--accent)" />
                    </>
                  )}
                  {p.icon === 'eye' && (
                    <>
                      <line x1="6" y1="8" x2="156" y2="8" stroke="var(--muted)" strokeWidth="1.5" />
                      <line x1="6" y1="17" x2="118" y2="17" stroke="var(--accent)" strokeWidth="2.2" />
                      <line x1="6" y1="26" x2="88" y2="26" stroke="var(--ink)" strokeWidth="1.5" />
                    </>
                  )}
                  {p.icon === 'seal' && (
                    <>
                      <rect x="4" y="6" width="160" height="22" rx="3" stroke="var(--line-strong)" strokeWidth="1.4" />
                      <circle cx="20" cy="17" r="5" fill="var(--accent)" />
                      <line x1="36" y1="17" x2="142" y2="17" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="6 4" />
                    </>
                  )}
                </svg>

                <h3 className="h2-title" style={{ fontSize: '1.18rem' }}>
                  {p.title}
                </h3>
                <p style={{ margin: '0.6rem 0 0', color: 'var(--muted)', fontSize: '0.94rem' }}>{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          [7] VISION & MISSION (EDITABLE PLACEHOLDERS)
          ===================================================================== */}
      <section aria-label="Vision and Mission" className="surface-2 section-pad">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div className="os-panel bracket-box" style={{ padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
              <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.65rem' }}>
                {siteContent.visionMission.visionTag}
              </div>
              <h2 className="h2-title">{siteContent.visionMission.visionHeading}</h2>
              <p style={{ margin: '0.85rem 0 0', color: 'var(--muted)' }}>{siteContent.visionMission.visionBody}</p>
            </div>

            <div className="os-panel bracket-box" style={{ padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}>
              <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.65rem' }}>
                {siteContent.visionMission.missionTag}
              </div>
              <h2 className="h2-title">{siteContent.visionMission.missionHeading}</h2>
              <p style={{ margin: '0.85rem 0 0', color: 'var(--muted)' }}>{siteContent.visionMission.missionBody}</p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          [8] FOUNDER — AMAN MEENA
          ===================================================================== */}
      <section aria-label="Founder" className="surface-bg section-pad">
        <div className="container">
          <div
            className="os-panel"
            style={{
              padding: 'clamp(1.5rem, 3.5vw, 2.75rem)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
              gap: '2.25rem',
              alignItems: 'center',
            }}
          >
            {/* Duotone Placeholder Frame until real photo exists */}
            <div
              style={{
                borderRadius: 'var(--radius)',
                border: '1px solid var(--line-strong)',
                backgroundColor: 'var(--surface-2)',
                height: 280,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                position: 'relative',
              }}
            >
              <span className="hud-label" style={{ color: 'var(--accent-text)', fontSize: '10.5px' }}>
                [FOUNDER] // PORTRAIT PLACEHOLDER
              </span>
              <svg width="86" height="86" viewBox="0 0 86 86" fill="none" aria-hidden="true">
                <circle cx="43" cy="30" r="14" stroke="var(--ink)" strokeWidth="1.8" />
                <path d="M 16 74 C 16 54, 70 54, 70 74" stroke="var(--accent)" strokeWidth="1.8" />
              </svg>
              <span className="hud-label" style={{ color: 'var(--muted)', fontSize: '10px' }}>
                DUOTONE SHADER SLOT READY
              </span>
            </div>

            <div>
              <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.5rem' }}>
                [FOUNDER] · {siteContent.brand.founder.role}
              </div>
              <h2 className="h1-title">{siteContent.brand.founder.name}.</h2>
              <p style={{ margin: '1rem 0 1.25rem', color: 'var(--muted)', maxWidth: '52ch' }}>
                {siteContent.brand.founder.bioPlaceholder}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', alignItems: 'center' }}>
                <a href={`mailto:${siteContent.brand.ownerEmail}`} className="os-btn os-btn--outline os-btn--compact">
                  <span>{siteContent.brand.ownerEmail}</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyEmail(siteContent.brand.ownerEmail, 'owner')}
                  data-cursor="COPY"
                  className="os-btn os-btn--primary os-btn--compact"
                >
                  {copiedKey === 'owner' ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                  <span>{copiedKey === 'owner' ? 'COPIED' : 'Copy Founder Email'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          [9] CONTACT CTA — OPEN SKY TRANSMISSION
          ===================================================================== */}
      <section aria-label="Contact CTA" className="surface-translucent section-pad" style={{ borderTop: '1px solid var(--line)' }}>
        <div className="container">
          <div className="hud-label" style={{ color: 'var(--accent-text)', marginBottom: '0.65rem' }}>
            <DecodeText text="[09] OPEN TRANSMISSION // CONTACT" />
          </div>
          <h2 className="display-title" style={{ fontSize: 'clamp(2.2rem, 5.5vw, 5.2rem)' }}>
            Let&apos;s build what&apos;s next.
            <span className="caret-blink" aria-hidden="true" />
          </h2>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center', marginTop: '2rem' }}>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                playSpatialClick(soundEnabled, 660);
                onNavigate('/contact', e.currentTarget);
              }}
              data-cursor="OPEN"
              className="os-btn os-btn--primary"
            >
              <span>Open Contact Form</span>
              <span className="os-btn__arrow">
                <ArrowRightIcon size={13} />
              </span>
            </a>

            <a href={`mailto:${siteContent.brand.officialEmail}`} className="os-btn os-btn--outline">
              <span>{siteContent.brand.officialEmail}</span>
            </a>

            <button
              type="button"
              onClick={() => copyEmail(siteContent.brand.officialEmail, 'official')}
              data-cursor="COPY"
              className="os-btn os-btn--outline"
            >
              {copiedKey === 'official' ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
              <span>{copiedKey === 'official' ? 'COPIED' : 'Copy Official Email'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
