'use client';

import React from 'react';
import Image from 'next/image';
import styles from './PrivateLabel.module.css';
import { SectionHeading } from '../ui/SectionHeading';

export function PrivateLabel() {
  const highlights = [
    {
      title: "Custom Branding",
      desc: "Tailor our high-quality formulations with your own brand identity.",
      icon: "🏷️"
    },
    {
      title: "White Label Manufacturing",
      desc: "Ready-to-market products manufactured under your established label.",
      icon: "✨"
    },
    {
      title: "Contract Manufacturing",
      desc: "End-to-end production solutions based on your exact specifications.",
      icon: "🏭"
    }
  ];

  return (
    <section id="private-label" className={`section-padding ${styles.privateLabelSection}`}>
      <div className={`container ${styles.contentWrapper}`}>
        <div className={styles.imageGrid}>
          <div className={styles.imageContainer}>
            <Image 
              src="/productimages/WhatsApp Image 2026-06-05 at 16.18.12.jpeg" 
              alt="Private Label Cosmetics 1"
              fill
              className={styles.image}
            />
          </div>
          <div className={styles.imageContainer}>
            <Image 
              src="/productimages/WhatsApp Image 2026-06-05 at 16.18.13.jpeg" 
              alt="Private Label Cosmetics 2"
              fill
              className={styles.image}
            />
          </div>
        </div>

        <div className={styles.textContent}>
          <SectionHeading 
            title="Private Label Solutions" 
            subtitle="Build your brand with our manufacturing expertise. We offer comprehensive private label services for ambitious beauty businesses."
            className="text-left"
          />
          
          <ul className={styles.highlightList}>
            {highlights.map((item, index) => (
              <li key={index} className={styles.highlightItem}>
                <div className={styles.itemIcon}>{item.icon}</div>
                <div className={styles.itemText}>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
