'use client';

import React from 'react';
import styles from './SectionHeading.module.css';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  theme?: 'light' | 'dark';
  size?: 'xl' | 'lg' | 'sm';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  size = 'lg',
  className = ''
}: SectionHeadingProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.15 });

  return (
    <div
      ref={ref}
      className={[
        styles.container,
        styles[align],
        styles[theme],
        styles[size],
        isVisible ? styles.visible : '',
        className
      ].filter(Boolean).join(' ')}
    >
      {eyebrow && (
        <span className={`${styles.eyebrow} eyebrow`}>{eyebrow}</span>
      )}
      <h2 className={`${styles.title} text-gradient`}>{title}</h2>
      <div className={styles.rule} aria-hidden="true" />
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}
