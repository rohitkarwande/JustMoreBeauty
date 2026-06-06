'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';
import { Button } from '../ui/Button';

const floatingCards = [
  { label: 'Premium Quality',        sub: 'Salon-grade formulations',    top: '12%',  right: '2%'  },
  { label: 'Bulk Production Ready',  sub: '50+ product variants',        top: '58%',  right: '0%'  },
];

export function Hero() {
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);

  // Subtle parallax orb movement on mouse
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth  - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      if (orb1Ref.current) orb1Ref.current.style.transform = `translate(${x * 0.6}px, ${y * 0.6}px)`;
      if (orb2Ref.current) orb2Ref.current.style.transform = `translate(${-x * 0.4}px, ${-y * 0.4}px)`;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className={styles.hero}>
      {/* Ambient glow orbs */}
      <div className={styles.orb1} ref={orb1Ref} aria-hidden="true" />
      <div className={styles.orb2} ref={orb2Ref} aria-hidden="true" />

      {/* Noise overlay */}
      <div className={styles.noise} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        {/* Left — Text Content */}
        <div className={styles.textCol}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            Premium B2B Cosmetic Manufacturing
          </div>

          <h1 className={styles.title}>
            Where{' '}
            <em className={styles.titleItalic}>Beauty</em>
            <br />
            Meets{' '}
            <span className={styles.titleGradient}>Precision</span>
          </h1>

          <p className={styles.subtitle}>
            We manufacture world-class salon and personal care products for distributors,
            wholesalers, and private-label brands — at scale.
          </p>

          <div className={styles.actions}>
            <a href="#products">
              <Button variant="primary" showArrow>Explore Portfolio</Button>
            </a>
            <a href="#contact">
              <Button variant="outline">Request Bulk Quote</Button>
            </a>
          </div>

          {/* Stats row */}
          <div className={styles.statsRow}>
            {[
              { n: '50+',    l: 'Product Variants'  },
              { n: '100+',   l: 'Business Clients'  },
              { n: '13',     l: 'Categories'        },
            ].map(({ n, l }) => (
              <div key={l} className={styles.statItem}>
                <span className={styles.statNumber}>{n}</span>
                <span className={styles.statLabel}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Visual */}
        <div className={styles.visualCol}>
          {/* Spinning gradient ring */}
          <div className={styles.ring} aria-hidden="true" />

          {/* Product image */}
          <div className={styles.imageFrame}>
            <Image
              src="/productimages/WhatsApp Image 2026-06-05 at 16.18.09.jpeg"
              alt="Premium cosmetic manufacturing — Massage Gel"
              fill
              className={styles.heroImg}
              priority
            />
          </div>

          {/* Floating info cards */}
          {floatingCards.map((card) => (
            <div
              key={card.label}
              className={styles.floatingCard}
              style={{ top: card.top, right: card.right }}
            >
              <div className={styles.cardDot} />
              <div>
                <div className={styles.cardLabel}>{card.label}</div>
                <div className={styles.cardSub}>{card.sub}</div>
              </div>
            </div>
          ))}

          {/* Decorative badge */}
          <div className={styles.badge} aria-hidden="true">
            <span className={styles.badgeText}>Pan-India</span>
            <span className={styles.badgeSub}>Manufacturing</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-label="Scroll down">
        <div className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </div>
    </section>
  );
}
