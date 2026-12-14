import { useEffect, useState } from 'react';
import './Hero.css';
import { bgFinal, bgOne, bgTwo } from '../assets/images';
import { DownArrow, instagram, twitter } from '../assets/icons';

const SECTIONS = [
  { id: 'hero', label: 'Start', stage: 'Trailhead' },
  { id: 'section-01', label: '01', stage: 'Basecamp' },
  { id: 'section-02', label: '02', stage: 'Ridge' },
  { id: 'section-03', label: '03', stage: 'Summit' },
];

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        if (!prefersReducedMotion && y < window.innerHeight * 1.5) {
          setScrollY(y);
        }

        let current = 'hero';
        for (const sec of SECTIONS) {
          const el = document.getElementById(sec.id);
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.45) {
              current = sec.id;
            }
          }
        }
        setActiveSection(current);
        rafId = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <section id="hero" className="hero" aria-label="Hero">
        <div className="hero-layers" aria-hidden="true">
          <img
            src={bgOne}
            alt=""
            className="hero-layer hero-layer-sky"
            style={{ transform: `translate3d(0, ${scrollY * 0.18}px, 0)` }}
          />
          <img
            src={bgTwo}
            alt=""
            className="hero-layer hero-layer-mid"
            style={{ transform: `translate3d(0, ${scrollY * 0.1}px, 0)` }}
          />
          <img
            src={bgFinal}
            alt=""
            className="hero-layer hero-layer-fg"
            style={{ transform: `translate3d(0, ${scrollY * 0.03}px, 0)` }}
          />
          <div className="hero-scrim-top" />
          <div className="hero-scrim-bottom" />
        </div>

        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            <span className="eyebrow-text">A Hiking Guide</span>
          </div>

          <h1 className="hero-title">
            Be prepared for the Mountains and beyond!
          </h1>

          <a href="#section-01" className="hero-scroll">
            <span>scroll down</span>
            <img src={DownArrow} alt="" width={16} height={24} aria-hidden="true" />
          </a>
        </div>
      </section>

      <aside className="social-rail" aria-label="Social media">
        <span className="social-rail-label">Follow us</span>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          aria-label="MNTN on Instagram"
          className="social-rail-link"
        >
          <img src={instagram} alt="" width={20} height={20} />
        </a>
        <a
          href="https://twitter.com"
          target="_blank"
          rel="noreferrer"
          aria-label="MNTN on Twitter"
          className="social-rail-link"
        >
          <img src={twitter} alt="" width={20} height={20} />
        </a>
      </aside>

      <nav className="progress-rail" aria-label="Section progress">
        <ul>
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className={`progress-rail-item ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <span className="progress-rail-stage">{sec.stage}</span>
                  <span>{sec.label}</span>
                  <span className="progress-rail-bar" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
};

export default Hero;
