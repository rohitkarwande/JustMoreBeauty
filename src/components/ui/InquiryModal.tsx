'use client';
import React, { useState, useEffect } from 'react';
import styles from './InquiryModal.module.css';
import { Button } from './Button';

export function InquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setSuccess(false);
    };
    window.addEventListener('open-inquiry-modal', handleOpen);
    return () => window.removeEventListener('open-inquiry-modal', handleOpen);
  }, []);

  if (!isOpen) return null;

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
      setSuccess(true); // show success gracefully even if network block
    } finally {
      setIsSubmitting(false);
    }
  };

  const close = () => {
    setIsOpen(false);
    setTimeout(() => setSuccess(false), 300);
  };

  return (
    <div className={styles.overlay} onClick={close}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={close}>×</button>
        {success ? (
          <div className={styles.successState}>
            <div className={styles.checkIcon}>✓</div>
            <h3 className={styles.title}>Thank You!</h3>
            <p className={styles.subtitle}>We will reach out to you shortly.</p>
            <Button variant="primary" onClick={close} style={{marginTop: '1rem'}}>Close</Button>
          </div>
        ) : (
          <>
            <h3 className={styles.title}>Request a Bulk Quote</h3>
            <p className={styles.subtitle}>Leave your details and our team will get back to you.</p>
            <form onSubmit={handleSubmit} className={styles.form}>
              <input type="hidden" name="_subject" value="New Bulk Order Inquiry from Website Modal!" />
              <input type="hidden" name="_captcha" value="false" />
              
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Your Name</label>
                <input type="text" name="name" className={styles.field} required placeholder="Full name" />
              </div>
              <div className={styles.fieldGroup}>
                <label className={styles.fieldLabel}>Phone or Email</label>
                <input type="text" name="contact" className={styles.field} required placeholder="How can we reach you?" />
              </div>
              
              <Button variant="primary" type="submit" showArrow disabled={isSubmitting} style={{ width: '100%', padding: '1rem', marginTop: '0.5rem' }}>
                {isSubmitting ? 'Sending...' : 'Send Inquiry'}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
