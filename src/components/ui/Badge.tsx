import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'gold' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  const variantClasses = {
    default: 'bg-coffee-light text-cream',
    gold: 'bg-gold text-coffee-dark',
    success: 'bg-green-600/30 text-green-300',
    warning: 'bg-yellow-600/30 text-yellow-300',
    error: 'bg-red-600/30 text-red-300',
  };

  return (
    <span className={`rounded-full font-medium inline-block ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
