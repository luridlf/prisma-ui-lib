/**
 * Modal Component
 * Componente para diálogos modales reutilizable
 */

import React from 'react';

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  closeButton = true,
}) => {
  const sizeStyles = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className={`bg-white rounded-xl shadow-2xl p-6 ${sizeStyles[size]}`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-on-surface">{title}</h2>
          {closeButton && (
            <button
              onClick={onClose}
              className="text-on-surface-variant hover:text-on-surface transition-colors"
              aria-label="Cerrar modal"
            >
              <span className="text-2xl">×</span>
            </button>
          )}
        </div>

        {/* Content */}
        <div className="text-on-surface">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
