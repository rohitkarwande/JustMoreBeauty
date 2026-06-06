'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './Trust.module.css';

function useCounter(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

const stats = [
  { number: 50,  suffix: '+', label: 'Product Variants',    sub: 'Across all categories'    },
  { number: 100, suffix: '+', label: 'Business Clients',    sub: 'Salons & distributors'     },
  { number: 13,  suffix: '+', label: 'Product Categories', sub: 'Salon to personal care'    },
];

const marqueeItems = [
  'Salon Grade Quality', 'ISO Compliant Manufacturing', 'Pan-India Distribution',
  'Private Label Ready', 'Bulk Order Capability', 'Trusted Formulations',
  'Fast Fulfillment', 'Premium Ingredients', 'Custom Branding',
];

export function Trust() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); obs.disconnect(); }
    }, { threshold: 0.25 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const c0 = useCounter(stats[0].number, 1800, inView);
  const c1 = useCounter(stats[1].number, 2000, inView);
  const c2 = useCounter(stats[2].number, 1400, inView);
  const counts = [c0, c1, c2];

  return (
    <section className={styles.section} ref={sectionRef}>
      {/* Orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />
      <div className={styles.noise}  aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <div className={styles.eyebrow}>
          <span className={styles.eyebrowLine} />
          Trusted Manufacturing Partner
          <span className={styles.eyebrowLine} />
        </div>

        <h2 className={styles.headline}>
          Numbers that{' '}
          <em className={styles.headlineItalic}>speak</em>
          <br />
          for themselves
        </h2>

        <div className={styles.statsGrid}>
          {stats.map((stat, i) => (
            <div key={stat.label} className={`${styles.statCard} ${inView ? styles.statVisible : ''}`} style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className={styles.statNumber}>
                {counts[i]}{stat.suffix}
              </div>
              <div className={styles.statLabel}>{stat.label}</div>
              <div className={styles.statSub}>{stat.sub}</div>
              <div className={styles.statLine} aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      {/* Marquee ticker */}
      <div className={styles.marqueeWrapper} aria-hidden="true">
        <div className={styles.marqueeFade} />
        <div className={styles.marqueeFadeRight} />
        <div className={styles.marqueeTrack}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <div key={i} className={styles.marqueeItem}>
              <span className={styles.marqueeDot} />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
