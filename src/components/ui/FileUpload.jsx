/**
 * FileUpload Component
 * Componente para subir archivos con drag & drop
 */

import React, { useState, useRef } from 'react';
import Alert from './Alert';

const FileUpload = ({
  accept = '.pdf,.docx,.doc',
  maxSize = 10 * 1024 * 1024, // 10MB por defecto
  multiple = false,
  onChange = () => {},
  label = 'Subir archivo',
  description = 'Arrastra aquí o haz clic para seleccionar',
  className = '',
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState([]);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const validateFiles = (fileList) => {
    setError(null);
    const newFiles = Array.from(fileList);
    const validFiles = [];

    newFiles.forEach((file) => {
      // Validar tipo de archivo
      const allowedTypes = accept.split(',').map(t => t.trim());
      const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
      
      if (!allowedTypes.some(type => fileExtension.includes(type.replace('*', '')))) {
        setError(`Archivo "${file.name}" no permitido. Solo: ${accept}`);
        return;
      }

      // Validar tamaño
      if (file.size > maxSize) {
        setError(`Archivo "${file.name}" demasiado grande. Máximo: ${(maxSize / 1024 / 1024).toFixed(1)}MB`);
        return;
      }

      validFiles.push(file);
    });

    if (validFiles.length > 0) {
      const updatedFiles = multiple ? [...files, ...validFiles] : validFiles;
      setFiles(updatedFiles);
      onChange(updatedFiles);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    const { files: droppedFiles } = e.dataTransfer;
    validateFiles(droppedFiles);
  };

  const handleFileSelect = (e) => {
    const { files: selectedFiles } = e.target;
    validateFiles(selectedFiles);
  };

  const removeFile = (index) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
    onChange(updatedFiles);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-on-surface">
          {label}
        </label>
      )}

      {/* Drag & Drop Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`
          p-8 border-2 border-dashed rounded-lg transition-all cursor-pointer
          ${isDragging
            ? 'border-primary bg-primary/5'
            : 'border-outline-variant bg-surface-container-low hover:bg-surface-container'
          }
        `}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleFileSelect}
          className="hidden"
        />

        <div className="text-center">
          <span className="material-symbols-outlined text-4xl text-primary mb-2 block">
            cloud_upload
          </span>
          <p className="font-medium text-on-surface">{description}</p>
          <p className="text-sm text-on-surface-variant mt-1">
            Tipos permitidos: {accept}
          </p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Files List */}
      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-medium text-on-surface">
            Archivos seleccionados ({files.length})
          </h4>
          <ul className="space-y-2">
            {files.map((file, index) => (
              <li
                key={`${file.name}-${index}`}
                className="flex items-center justify-between p-3 bg-surface-container-low rounded-lg border border-outline-variant/30"
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">
                    insert_drive_file
                  </span>
                  <div>
                    <p className="text-sm font-medium text-on-surface">
                      {file.name}
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      {(file.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeFile(index)}
                  className="text-on-surface-variant hover:text-error transition-colors"
                  aria-label="Eliminar archivo"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
