'use client';

import React from 'react';
import Image from 'next/image';
import styles from './About.module.css';
import { SectionHeading } from '../ui/SectionHeading';

export function About() {
  return (
    <section id="about" className={`section-padding ${styles.aboutSection}`}>
      <div className={`container ${styles.contentWrapper}`}>
        
        <div>
          <SectionHeading 
            title="Our Story & Expertise" 
            className="text-left"
          />
          
          <div className={styles.textContent}>
            <p>
              At Just More Beauty, we believe that exceptional cosmetic products start with exceptional manufacturing. For years, we have been the silent force behind some of the most successful salon and personal care brands in the industry.
            </p>
            <p>
              Our state-of-the-art facility is designed for scale and precision. From raw material sourcing to final packaging, our rigorous quality control ensures that every batch meets international standards.
            </p>
            <p>
              Whether you are a distributor looking for reliable bulk supply, or a salon aiming to launch your own private label, our professional team is dedicated to bringing your vision to life with uncompromising quality.
            </p>
          </div>
          
          <div className={styles.stats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>1M+</span>
              <span className={styles.statLabel}>Units Produced</span>
            </div>
          </div>
        </div>

        <div className={styles.imageWrapper}>
          <Image 
            src="/productimages/WhatsApp Image 2026-06-05 at 16.18.10 (3).jpeg" 
            alt="Manufacturing Facility"
            fill
            className={styles.image}
          />
          <div className={styles.accentBox}></div>
        </div>

      </div>
    </section>
  );
}
