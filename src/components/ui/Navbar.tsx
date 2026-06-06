'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';
import { Button } from './Button';

const navItems = [
  { name: 'Home',          href: '#home'          },
  { name: 'Products',      href: '#products'      },
  { name: 'Manufacturing', href: '#manufacturing'  },
  { name: 'Private Label', href: '#private-label' },
  { name: 'About',         href: '#about'         },
];

export function Navbar() {
  const [isScrolled, setIsScrolled]         = useState(false);
  const [isMobileOpen, setIsMobileOpen]     = useState(false);
  const [activeSection, setActiveSection]   = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Active section detection
      const sections = ['home', 'products', 'manufacturing', 'private-label', 'about', 'contact'];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  return (
    <>
      <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          {/* Logo */}
          <Link href="/" className={styles.logo} onClick={() => setIsMobileOpen(false)}>
            <Image src="/logo.png" alt="Just More Beauty" width={340} height={90} className={styles.logoImg} priority />
          </Link>

          {/* Desktop Links */}
          <div className={styles.links}>
            {navItems.map(item => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`${styles.link} ${isActive ? styles.linkActive : ''}`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className={styles.cta}>
            <a href="#" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('open-inquiry-modal')); }}>
              <Button variant="primary" showArrow>Bulk Inquiry</Button>
            </a>
          </div>

          {/* Hamburger */}
          <button
            className={`${styles.hamburger} ${isMobileOpen ? styles.open : ''}`}
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle navigation"
            aria-expanded={isMobileOpen}
          >
            <span className={styles.bar} />
            <span className={styles.bar} />
            <span className={styles.bar} />
          </button>
        </div>
      </nav>

      {/* Full-screen Mobile Overlay */}
      <div className={`${styles.mobileOverlay} ${isMobileOpen ? styles.overlayOpen : ''}`} aria-hidden={!isMobileOpen}>
        <div className={styles.mobileInner}>
          <nav className={styles.mobileLinks}>
            {navItems.map((item, i) => (
              <Link
                key={item.name}
                href={item.href}
                className={styles.mobileLink}
                style={{ animationDelay: `${i * 0.06}s` }}
                onClick={() => setIsMobileOpen(false)}
              >
                <span className={styles.mobileLinkNum}>0{i + 1}</span>
                {item.name}
              </Link>
            ))}
          </nav>
          <div className={styles.mobileContact}>
            <a href="tel:+917218843739" className={styles.mobileContactLine}>+91 721 884 3739</a>
            <a href="mailto:justmorebeauty.in@gmail.com" className={styles.mobileContactLine}>justmorebeauty.in@gmail.com</a>
            <a href="#" onClick={(e) => { e.preventDefault(); setIsMobileOpen(false); window.dispatchEvent(new CustomEvent('open-inquiry-modal')); }}>
              <Button variant="primary" style={{ width: '100%', marginTop: '2rem' }} showArrow>
                Request Bulk Order
              </Button>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
