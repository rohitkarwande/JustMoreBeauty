'use client';

import React, { useEffect, useRef } from 'react';
import styles from './Process.module.css';
import { SectionHeading } from '../ui/SectionHeading';

const steps = [
  {
    title: "Raw Material Sourcing",
    desc: "We procure premium, certified ingredients globally to ensure base quality.",
    icon: "🌱"
  },
  {
    title: "Research & Formulation",
    desc: "Our lab experts develop and refine the perfect product formula tailored to requirements.",
    icon: "🧪"
  },
  {
    title: "Bulk Manufacturing",
    desc: "State-of-the-art machinery handles large-scale production with precise consistency.",
    icon: "⚙️"
  },
  {
    title: "Quality Testing",
    desc: "Rigorous quality control processes check every batch for safety and efficacy.",
    icon: "🔬"
  },
  {
    title: "Packaging & Private Label",
    desc: "Custom filling and packaging designed to elevate your brand's presence.",
    icon: "📦"
  },
  {
    title: "Bulk Dispatch",
    desc: "Secure and timely logistics for domestic and international wholesale delivery.",
    icon: "🚚"
  }
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
          }
        });
      },
      { threshold: 0.6, rootMargin: '0px 0px -50px 0px' }
    );

    const items = containerRef.current?.querySelectorAll(`.${styles.timelineItem}`);
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="manufacturing" className={`section-padding ${styles.processSection}`}>
      <div className="container">
        <SectionHeading 
          title="Manufacturing Process" 
          subtitle="A transparent, quality-first approach to cosmetic production."
        />
        
        <div className={styles.timeline} ref={containerRef}>
          {steps.map((step, index) => (
            <div key={index} className={styles.timelineItem}>
              <div className={styles.timelineIcon}>{step.icon}</div>
              <div className={styles.timelineContent}>
                <h3 className={styles.timelineTitle}>0{index + 1}. {step.title}</h3>
                <p className={styles.timelineDesc}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
