'use client';

import React, { useState } from 'react';
import styles from './Contact.module.css';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';

const contactInfo = [
  {
    label: 'Address',
    value: 'Nk International, Vasai Virar',
    href: '',
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    )
  },
  {
    label: 'Phone',
    value: '+91 721 884 3739',
    href: 'tel:+917218843739',
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.45 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z"/>
      </svg>
    )
  },
  {
    label: 'Email',
    value: 'justmorebeauty.in@gmail.com',
    href: 'mailto:justmorebeauty.in@gmail.com',
    icon: (
      <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    )
  }
];

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);

    try {
      await fetch('https://formsubmit.co/ajax/justmorebeauty.in@gmail.com', {
        method: 'POST',
        headers: {
            'Accept': 'application/json'
        },
        body: formData
      });
      setSuccess(true);
    } catch (error) {
      console.error(error);
      setSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className={styles.section}>
      {/* Glow orbs */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />
      <div className={styles.noise} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        {/* Left editorial column */}
        <div className={styles.leftCol}>
          <SectionHeading
            eyebrow="Get In Touch"
            title="Let's Build Your Beauty Brand"
            subtitle="Whether you need bulk orders, private label manufacturing, or a long-term supply partner — we are ready."
            align="left"
            theme="dark"
          />

          <div className={styles.contactList}>
            {contactInfo.map(info => (
              <div key={info.label} className={styles.contactItem}>
                <div className={styles.contactIcon}>{info.icon}</div>
                <div>
                  <div className={styles.contactLabel}>{info.label}</div>
                  {info.href ? (
                    <a href={info.href} className={styles.contactValue}>{info.value}</a>
                  ) : (
                    <div className={styles.contactValue}>{info.value}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* WhatsApp direct link */}
          <a
            href="https://wa.me/917218843739?text=Hi%2C%20I%20am%20interested%20in%20bulk%20cosmetic%20manufacturing."
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsappBtn}
          >
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chat on WhatsApp
          </a>
        </div>

        {/* Right — Inquiry Form */}
        <div className={styles.formCard}>
          {success ? (
            <div className={styles.formHeader} style={{ textAlign: 'center', border: 'none', paddingBottom: '2rem' }}>
              <div style={{ fontSize: '3rem', color: '#25D366', marginBottom: '1rem' }}>✓</div>
              <h3 className={styles.formTitle}>Thank You!</h3>
              <p className={styles.formSub}>We will reach out to you shortly.</p>
            </div>
          ) : (
            <>
              <div className={styles.formHeader}>
                <h3 className={styles.formTitle}>Request a Bulk Quote</h3>
                <p className={styles.formSub}>We'll reach out within 24 hours.</p>
              </div>

              <form onSubmit={handleSubmit} className={styles.form}>
                <input type="hidden" name="_subject" value="New Bulk Order Inquiry from Website!" />
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />

                <div className={styles.fieldGroup}>
                  <label htmlFor="name" className={styles.fieldLabel}>Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className={styles.field}
                    required
                    placeholder="Full name"
                    autoComplete="name"
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="contact" className={styles.fieldLabel}>Phone or Email</label>
                  <input
                    type="text"
                    id="contact"
                    name="contact"
                    className={styles.field}
                    required
                    placeholder="How can we reach you?"
                    autoComplete="tel"
                  />
                </div>

                <Button type="submit" variant="primary" showArrow disabled={isSubmitting} style={{ width: '100%', padding: '1rem', fontSize: 'var(--text-sm)' }}>
                  {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                </Button>
              </form>
            </>
          )}
        </div>
      </div>

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/917218843739?text=Hi%2C%20I%20am%20interested%20in%20bulk%20cosmetic%20manufacturing."
        className={styles.whatsappFloat}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </section>
  );
}
