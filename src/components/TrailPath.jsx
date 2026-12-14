/* eslint-disable react/prop-types */
import { useEffect, useMemo, useRef, useState } from 'react';
import './TrailPath.css';

const WAYPOINTS = [
  { xFrac: 0.07, yFrac: 0.167, threshold: 0.14 },
  { xFrac: 0.93, yFrac: 0.5, threshold: 0.5 },
  { xFrac: 0.07, yFrac: 0.833, threshold: 0.84 },
];

function buildDesktopPath(w, h) {
  const cx = w * 0.5;
  const lx = w * 0.07;
  const rx = w * 0.93;
  const xMidL = w * 0.35;
  const xMidR = w * 0.65;

  const y1 = h * 0.167;
  const yM1 = h * 0.333;
  const y2 = h * 0.5;
  const yM2 = h * 0.667;
  const y3 = h * 0.833;
  const yEnd = h + 28;

  return [
    `M ${cx} 0`,
    `C ${cx} ${h * 0.075}, ${lx} ${h * 0.085}, ${lx} ${y1}`,
    `C ${lx} ${h * 0.255}, ${xMidL} ${h * 0.28}, ${cx} ${yM1}`,
    `C ${xMidR} ${h * 0.386}, ${rx} ${h * 0.412}, ${rx} ${y2}`,
    `C ${rx} ${h * 0.588}, ${xMidR} ${h * 0.614}, ${cx} ${yM2}`,
    `C ${xMidL} ${h * 0.72}, ${lx} ${h * 0.745}, ${lx} ${y3}`,
    `C ${lx} ${h * 0.915}, ${cx} ${h * 0.925}, ${cx} ${yEnd}`,
  ].join(' ');
}

const TrailPath = ({ wrapperRef }) => {
  const pathRef = useRef(null);
  const [size, setSize] = useState({ w: 1200, h: 2400 });
  const [totalLength, setTotalLength] = useState(0);
  const [progress, setProgress] = useState(0);
  const [guidePose, setGuidePose] = useState({ x: 600, y: 0, angle: 90 });

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return undefined;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [wrapperRef]);

  const desktopPath = useMemo(() => buildDesktopPath(size.w, size.h), [size.w, size.h]);

  useEffect(() => {
    if (pathRef.current) {
      setTotalLength(pathRef.current.getTotalLength());
    }
  }, [desktopPath]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const computePose = (prog, len) => {
      const path = pathRef.current;
      if (!path || !len) return;
      const dist = Math.max(0, Math.min(len, prog * len));
      const pt = path.getPointAtLength(dist);
      const ahead = path.getPointAtLength(Math.min(len, dist + 6));
      const behind = path.getPointAtLength(Math.max(0, dist - 6));
      const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;

      setGuidePose({ x: pt.x, y: pt.y, angle });
    };

    if (prefersReducedMotion) {
      setProgress(1);
      if (pathRef.current) {
        computePose(1, pathRef.current.getTotalLength());
      }
      return undefined;
    }

    let rafId = null;

    const updateProgress = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const el = wrapperRef.current;
        if (el) {
          const rect = el.getBoundingClientRect();
          const startY = window.innerHeight * 0.6;
          const endY = window.innerHeight * 0.72;
          const totalTravel = rect.height - (endY - startY);
          const raw = totalTravel > 0 ? (startY - rect.top) / totalTravel : 0;
          const clamped = Math.max(0, Math.min(1, raw));

          setProgress(clamped);
          const len = pathRef.current ? pathRef.current.getTotalLength() : 0;
          if (len) computePose(clamped, len);
        }
        rafId = null;
      });
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [wrapperRef, totalLength]);

  const dashOffset = totalLength ? totalLength * (1 - progress) : 0;

  return (
    <div className="trail-overlay" aria-hidden="true">
      <svg
        className="trail-svg-desktop"
        viewBox={`0 0 ${size.w} ${size.h}`}
      >
        <path className="trail-track-bg" d={desktopPath} />
        <path
          ref={pathRef}
          className="trail-track-active"
          d={desktopPath}
          style={
            totalLength
              ? {
                  strokeDasharray: totalLength,
                  strokeDashoffset: dashOffset,
                }
              : undefined
          }
        />
      </svg>

      <div className="trail-waypoints-desktop">
        {WAYPOINTS.map((pt, idx) => {
          const lit = progress >= pt.threshold;
          return (
            <span
              key={idx}
              className={`trail-waypoint ${lit ? 'is-lit' : ''}`}
              style={{ left: `${pt.xFrac * 100}%`, top: `${pt.yFrac * 100}%` }}
            >
              <span className="trail-waypoint-dot" />
            </span>
          );
        })}

        {progress > 0.005 && (
          <div
            className="trail-guide-vehicle"
            style={{
              left: `${guidePose.x}px`,
              top: `${guidePose.y}px`,
              transform: `translate(-50%, -50%) rotate(${guidePose.angle}deg)`,
            }}
          >
            <svg viewBox="0 0 44 26" width="38" height="22" className="trail-vehicle-svg">
              <polygon points="35,7 44,3 44,23 35,19" fill="rgba(251, 215, 132, 0.28)" />
              <rect x="4" y="4" width="30" height="18" rx="5" fill="#FBD784" stroke="#0B1D26" strokeWidth="1.5" />
              <rect x="9" y="7" width="14" height="12" rx="2" fill="#C9A34E" />
              <path d="M26 6.5 L31 8 L31 18 L26 19.5 Z" fill="#0B1D26" />
              <path d="M37 9 L42 13 L37 17" fill="none" stroke="#FBD784" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        )}
      </div>

      <div className="trail-mobile-line">
        <div
          className="trail-mobile-progress"
          style={{ height: `${progress * 100}%` }}
        />
        {progress > 0.01 && (
          <span
            className="trail-mobile-arrow"
            style={{ top: `${progress * 100}%` }}
          >
            ▼
          </span>
        )}
      </div>
    </div>
  );
};

export default TrailPath;
