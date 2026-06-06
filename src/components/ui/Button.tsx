import React from 'react';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost-dark';
  children: React.ReactNode;
  showArrow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', children, className, showArrow = false, ...props }, ref) => {
    const variantClass = variant === 'ghost-dark' ? styles['ghost-dark'] : styles[variant];
    const combinedClassName = `${styles.button} ${variantClass} ${className || ''}`.trim();

    return (
      <button ref={ref} className={combinedClassName} {...props}>
        {children}
        {showArrow && <span className={styles.arrow} aria-hidden="true">→</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
