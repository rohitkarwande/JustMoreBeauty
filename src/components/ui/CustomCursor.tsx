'use client';

import React, { useEffect, useState } from 'react';
import styles from './CustomCursor.module.css';

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop
    if (window.matchMedia('(max-width: 768px)').matches) return;

    let rafId: number;
    let targetX = -100, targetY = -100;
    let trailX = -100, trailY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setPos({ x: targetX, y: targetY });
      if (!isVisible) setIsVisible(true);
    };

    const animate = () => {
      trailX += (targetX - trailX) * 0.12;
      trailY += (targetY - trailY) * 0.12;
      setTrailPos({ x: trailX, y: trailY });
      rafId = requestAnimationFrame(animate);
    };

    const handleMouseEnterInteractive = () => setIsHovering(true);
    const handleMouseLeaveInteractive = () => setIsHovering(false);

    const interactiveEls = document.querySelectorAll('a, button, [role="button"]');
    interactiveEls.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnterInteractive);
      el.addEventListener('mouseleave', handleMouseLeaveInteractive);
    });

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
      interactiveEls.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnterInteractive);
        el.removeEventListener('mouseleave', handleMouseLeaveInteractive);
      });
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Dot — follows cursor exactly */}
      <div
        className={`${styles.dot} ${isHovering ? styles.dotHover : ''}`}
        style={{ transform: `translate(${pos.x - 4}px, ${pos.y - 4}px)` }}
        aria-hidden="true"
      />
      {/* Ring — trails behind with lerp */}
      <div
        className={`${styles.ring} ${isHovering ? styles.ringHover : ''}`}
        style={{ transform: `translate(${trailPos.x - 20}px, ${trailPos.y - 20}px)` }}
        aria-hidden="true"
      />
    </>
  );
}
