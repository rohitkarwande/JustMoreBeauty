'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import styles from './Gallery.module.css';
import { SectionHeading } from '../ui/SectionHeading';

const galleryImages = [
  "/productimages/WhatsApp Image 2026-06-05 at 16.18.06 (2).jpeg",
  "/productimages/WhatsApp Image 2026-06-05 at 16.18.04.jpeg",
  "/productimages/WhatsApp Image 2026-06-05 at 16.18.08 (1).jpeg",
  "/productimages/WhatsApp Image 2026-06-05 at 16.18.09 (1).jpeg",
  "/productimages/WhatsApp Image 2026-06-05 at 16.18.11 (2).jpeg",
  "/productimages/WhatsApp Image 2026-06-05 at 16.18.12 (2).jpeg",
  "/productimages/WhatsApp Image 2026-06-05 at 16.18.10.jpeg",
  "/productimages/WhatsApp Image 2026-06-05 at 16.18.07.jpeg"
];

export function Gallery() {
  return (
    <section className={`section-padding ${styles.gallerySection}`}>
      <div className="container">
        <SectionHeading 
          title="Facility & Product Gallery" 
          subtitle="Explore our manufacturing capabilities and finished product quality."
        />
        
        <div className={styles.masonry}>
          {galleryImages.map((img, index) => (
            <div key={index} className={styles.galleryItem}>
              <Image 
                src={img} 
                alt={`Gallery image ${index + 1}`} 
                fill
                className={styles.image}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
