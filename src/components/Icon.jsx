import React from 'react';

export default function Icon({ name, className = '', size = 'medium', style }) {
  const sizeClass = {
    small: 'icon-small',
    medium: 'icon-medium',
    large: 'icon-large'
  }[size];

  return (
    <span 
      className={`material-icons ${sizeClass} ${className}`}
      style={style}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}