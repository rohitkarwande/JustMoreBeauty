'use client';

import React from 'react';
import styles from './Categories.module.css';
import { SectionHeading } from '../ui/SectionHeading';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const categories = [
  {
    title: "Hair Care",
    icon: "💆‍♀️",
    items: ["Shampoo", "Hair Conditioner"]
  },
  {
    title: "Skin Care",
    icon: "✨",
    items: ["Massage Cream", "Face Pack", "Face Wash", "Cleansing Milk", "Scrub"]
  },
  {
    title: "Personal Care",
    icon: "🌿",
    items: ["Body Wash", "Hand Wash", "Moisturizing Lotion", "Skin Toner", "Rose Water"]
  },
  {
    title: "Salon Essentials",
    icon: "✂️",
    items: ["Shaving Gel", "Bath Salt", "Perfume", "Cleaners"]
  }
];

export function Categories() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="categories" className={`section-padding ${styles.categoriesSection}`}>
      <div className="container">
        <SectionHeading 
          title="Product Categories" 
          subtitle="Explore our comprehensive range of high-quality formulations designed for professional use and retail distribution."
        />
        
        <div 
          ref={ref} 
          className={styles.grid}
          style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'translateY(0)' : 'translateY(30px)', transition: 'all 0.8s ease' }}
        >
          {categories.map((category, index) => (
            <div key={index} className={styles.card} style={{ transitionDelay: `${index * 0.1}s` }}>
              <div className={styles.iconContainer}>
                {category.icon}
              </div>
              <h3 className={styles.title}>{category.title}</h3>
              <ul className={styles.list}>
                {category.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
