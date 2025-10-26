import React from 'react';
import styles from './Button.module.css';

type ButtonProps = {
  variant?: 'primary' | 'outline';
  as?: 'button' | 'a';
} & React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement>;

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  as = 'button',
  children,
  ...props
}) => {
  const className = `${styles.base} ${styles[variant]} ${props.className ? props.className : ''}`;

  if (as === 'a') {
    return (
      <a {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)} className={className}>
      {children}
    </button>
  );
};

export default Button;
