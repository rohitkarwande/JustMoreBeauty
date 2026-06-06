'use client';

import React from 'react';
import styles from './WhyChooseUs.module.css';
import { SectionHeading } from '../ui/SectionHeading';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const features = [
  {
    num: '01',
    title: 'Premium Ingredients',
    desc: 'We source only the highest-grade raw materials, globally verified and tested at every batch stage.',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
      </svg>
    )
  },
  {
    num: '02',
    title: 'Modern Facility',
    desc: 'State-of-the-art manufacturing facility with rigorous quality checkpoints at every production stage.',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>
      </svg>
    )
  },
  {
    num: '03',
    title: 'Consistent Quality',
    desc: 'Every batch undergoes strict testing to ensure uniform standards across all formulations.',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    )
  },
  {
    num: '04',
    title: 'Bulk Capability',
    desc: 'Scale your orders from small salon needs to large distributor volumes without production delays.',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      </svg>
    )
  },
  {
    num: '05',
    title: 'Fast Fulfillment',
    desc: 'Efficient production scheduling and logistics ensure your orders arrive on time, every time.',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    )
  },
  {
    num: '06',
    title: 'Dedicated Support',
    desc: 'A dedicated account team manages your relationship end-to-end, from inquiry to delivery.',
    icon: (
      <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    )
  }
];

export function WhyChooseUs() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.08 });

  return (
    <section className={`section-padding ${styles.section}`}>
      <div className="container">
        <SectionHeading
          eyebrow="Our Strengths"
          title="Why Choose Just More Beauty"
          subtitle="We are more than a manufacturer — we are your strategic production partner."
        />

        <div ref={ref} className={styles.grid}>
          {features.map((f, i) => (
            <div
              key={f.num}
              className={`${styles.card} ${isVisible ? styles.cardVisible : ''}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className={styles.cardNum}>{f.num}</div>
              <div className={styles.iconWrap}>{f.icon}</div>
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.desc}</p>
              <div className={styles.hoverLine} aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
