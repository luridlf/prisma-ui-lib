/**
 * Avatar Component
 * Avatar con iniciales para proteger datos sensibles
 */

import React from 'react';

/**
 * Genera iniciales y color basado en el nombre
 */
const createInitialAvatar = (name) => {
  if (!name) return { initials: '?', color: '#999' };

  const parts = name.trim().split(' ');
  const initials = parts
    .map((part) => part.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');

  // Hash del nombre para generar un color consistente
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  const hue = Math.abs(hash) % 360;
  const color = `hsl(${hue}, 70%, 50%)`;

  return { initials, color };
};

const Avatar = ({
  name,
  size = 'md',
  className = '',
}) => {
  const { initials, color } = createInitialAvatar(name);

  const sizeClasses = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
  };

  return (
    <div
      className={`
        ${sizeClasses[size]}
        rounded-full
        flex items-center justify-center
        font-bold text-white
        shadow-md
        ${className}
      `}
      style={{ backgroundColor: color }}
      title={`Iniciales: ${initials}`}
    >
      {initials}
    </div>
  );
};

export default Avatar;
