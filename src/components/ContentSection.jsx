/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import './ContentSection.css';
import { RightArrow } from '../assets/icons';

const ContentSection = ({ item, onReadMore }) => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return undefined;
    }

    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.22, rootMargin: '0px 0px -60px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={item.id}
      className={`guide-section ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby={`${item.id}-title`}
    >
      {item.anchorId && <span id={item.anchorId} className="section-anchor" aria-hidden="true" />}

      <div className={`guide-container ${item.reversed ? 'is-reversed' : ''}`}>
        <div className="guide-text">
          <span className="guide-number" aria-hidden="true">
            {item.number}
          </span>

          <div className="eyebrow guide-eyebrow">
            <span className="eyebrow-line" aria-hidden="true" />
            <span className="eyebrow-text">{item.lineTitle}</span>
            {item.stage && <span className="guide-stage">{item.stage}</span>}
          </div>

          <h2 id={`${item.id}-title`} className="guide-title">
            {item.title}
          </h2>

          <p className="guide-para">{item.para}</p>

          <button
            type="button"
            className="guide-read-more"
            onClick={() => onReadMore(item)}
          >
            <span>read more</span>
            <img src={RightArrow} alt="" width={24} height={16} aria-hidden="true" />
          </button>
        </div>

        <div className="guide-media">
          <img
            src={item.imgURL}
            alt={item.imgAlt}
            width={566}
            height={720}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default ContentSection;
