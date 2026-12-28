import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'teal' | 'outline' | 'onDark';
  size?: 'sm' | 'md' | 'lg';
  asLink?: boolean;
  href?: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  asLink = false,
  href = '#',
  children,
  icon,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer select-none';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-2 gap-1.5 min-h-[36px]',
    md: 'text-sm px-4 sm:px-5 py-2.5 gap-2 min-h-[42px]',
    lg: 'text-base px-5 sm:px-6 py-3 sm:py-3.5 gap-2.5 font-semibold min-h-[46px]',
  }[size];

  const variantStyles = {
    primary:
      'bg-brand-blue-600 text-white hover:bg-brand-blue-700 active:bg-brand-blue-800 shadow-sm hover:shadow focus-visible:ring-brand-blue-600',
    secondary:
      'bg-slate-100 text-brand-blue-900 hover:bg-slate-200 active:bg-slate-300 focus-visible:ring-slate-400',
    teal:
      'bg-brand-teal-500 text-brand-blue-950 hover:bg-brand-teal-400 active:bg-brand-teal-300 focus-visible:ring-white focus-visible:ring-offset-brand-blue-800',
    outline:
      'border border-slate-300 text-slate-700 hover:border-brand-blue-600 hover:text-brand-blue-600 active:bg-brand-blue-50/50 bg-white focus-visible:ring-brand-blue-600',
    onDark:
      'border border-brand-blue-300 text-white hover:bg-brand-blue-700 active:bg-brand-blue-600 focus-visible:ring-white focus-visible:ring-offset-brand-blue-800',
  }[variant];

  const fullClassName = `${baseStyles} ${sizeStyles} ${variantStyles} ${className}`;

  if (asLink) {
    return (
      <a href={href} className={fullClassName}>
        {children}
        {icon && <span className="transition-transform group-hover:translate-x-0.5">{icon}</span>}
      </a>
    );
  }

  return (
    <button className={fullClassName} {...props}>
      {children}
      {icon && <span className="transition-transform group-hover:translate-x-0.5">{icon}</span>}
    </button>
  );
}
