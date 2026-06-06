import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Gradient divider at top */}
      <div className={styles.topDivider} aria-hidden="true" />
      <div className={styles.noise} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        {/* Brand */}
        <div className={styles.brand}>
          <Image src="/logo.png" alt="Just More Beauty" width={260} height={71} className={styles.logo} />
          <p className={styles.tagline}>
            <em>Crafting beauty at scale.</em>
          </p>
          <p className={styles.brandDesc}>
            Premium cosmetic and salon product manufacturer. Bulk orders, private label solutions, and high-quality formulations for beauty businesses across India.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className={styles.colTitle}>Navigate</h4>
          <ul className={styles.linkList}>
            {[
              { label: 'Home',                href: '#home'          },
              { label: 'Products',            href: '#products'      },
              { label: 'Manufacturing',       href: '#manufacturing' },
              { label: 'Private Label',       href: '#private-label' },
              { label: 'About Us',            href: '#about'         },
            ].map(item => (
              <li key={item.label}>
                <Link href={item.href} className={styles.link}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Product Lines */}
        <div>
          <h4 className={styles.colTitle}>Product Lines</h4>
          <ul className={styles.linkList}>
            {['Massage Creams', 'Scrubs & Gels', 'Face Packs', 'Shampoos', 'Bath Salts', 'Perfumes'].map(p => (
              <li key={p}>
                <Link href="#products" className={styles.link}>{p}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.column}>
          <h4 className={styles.colTitle}>Contact Us</h4>
          <ul className={styles.linkList}>
            <li><a href="tel:+917218843739" className={styles.link}>+91 721 884 3739</a></li>
            <li><a href="mailto:justmorebeauty.in@gmail.com" className={styles.link}>justmorebeauty.in@gmail.com</a></li>
            <li style={{ color: 'var(--muted)', marginTop: '0.5rem', fontSize: '0.9rem' }}>Nk International, Vasai Virar</li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <p className={styles.copyright}>
              &copy; {new Date().getFullYear()} Just More Beauty. All rights reserved.
            </p>
            <p className={styles.madeIn}>Made in India 🇮🇳</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
