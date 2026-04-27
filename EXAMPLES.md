# Ejemplo de Uso - Prisma UI Lib

Ejemplos prácticos de cómo utilizar los componentes de Prisma UI Lib en tus proyectos React + Vite.

## 📦 Instalación Inicial del Proyecto

```bash
# Crear nuevo proyecto Vite con React
npm create vite@latest my-app -- --template react
cd my-app

# Instalar dependencias
npm install

# Instalar Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Instalar prisma-ui-lib
npm install prisma-ui-lib
```

## ⚙️ Configuración de Tailwind

Edita `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./node_modules/prisma-ui-lib/dist/**/*.js", // ← Agregar esta línea
  ],
  theme: {
    extend: {
      colors: {
        // Colores de Prisma UI
        "on-primary-container": "#595f34",
        "surface-tint": "#5c6236",
        "surface-container-high": "#f8e6c6",
        "secondary-fixed-dim": "#e4c526",
        "inverse-on-surface": "#ffefd3",
        "surface-container": "#feeccb",
        "tertiary-fixed-dim": "#ffb954",
        "on-tertiary-container": "#7f5200",
        "on-primary": "#ffffff",
        "tertiary": "#835500",
        "secondary-container": "#fedf41",
        "primary-fixed-dim": "#c4cb96",
        "on-error": "#ffffff",
        "primary": "#5c6236",
        "tertiary-fixed": "#ffddb4",
        "surface-container-lowest": "#ffffff",
        "outline-variant": "#c8c7b9",
        "background": "#fff8f2",
        "on-background": "#231a07",
        "on-surface-variant": "#47483d",
        "secondary": "#6e5e00",
        "error": "#ba1a1a",
        "primary-fixed": "#e0e7b0",
        "surface-dim": "#ead8b8",
        "surface": "#fff8f2",
        "error-container": "#ffdad6",
        "inverse-primary": "#c4cb96",
        "secondary-fixed": "#ffe259",
        "on-tertiary": "#ffffff",
        "on-tertiary-fixed": "#291800",
        "on-secondary": "#ffffff",
        "outline": "#78786b",
        "on-surface": "#231a07",
        "on-tertiary-fixed-variant": "#633f00",
        "on-secondary-container": "#736200",
        "on-primary-fixed": "#191e00",
        "surface-bright": "#fff8f2",
        "surface-variant": "#f2e0c0",
        "surface-container-highest": "#f2e0c0",
        "on-secondary-fixed": "#211b00",
        "surface-container-low": "#fff2de",
        "on-primary-fixed-variant": "#444a21",
        "on-error-container": "#410e0b",
      },
    },
  },
  plugins: [],
};
```

## 🎨 Setup en main.jsx

```jsx
// main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import 'prisma-ui-lib/dist/styles.css' // ← Importar estilos de la librería
import './index.css' // ← Tu CSS global

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

## 📝 Ejemplos de Componentes

### 1. Button - Botón Simple

```jsx
import { Button } from 'prisma-ui-lib';

export function ButtonExample() {
  const handleClick = () => {
    console.log('¡Botón presionado!');
  };

  return (
    <div className="space-y-4">
      {/* Variantes */}
      <Button variant="primary" onClick={handleClick}>
        Botón Principal
      </Button>
      <Button variant="secondary">
        Botón Secundario
      </Button>
      <Button variant="outline">
        Botón Outline
      </Button>
      <Button variant="danger">
        Eliminar
      </Button>

      {/* Tamaños */}
      <div className="space-x-2">
        <Button size="sm">Pequeño</Button>
        <Button size="md">Medio</Button>
        <Button size="lg">Grande</Button>
      </div>

      {/* Estados */}
      <Button disabled>Deshabilitado</Button>
      <Button loading>Cargando...</Button>
      <Button fullWidth>Ancho Completo</Button>
    </div>
  );
}
```

### 2. Input - Campo de Texto

```jsx
import { Input } from 'prisma-ui-lib';
import { useState } from 'react';

export function InputExample() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setEmail(e.target.value);
    setError('');
  };

  const handleValidate = () => {
    if (!email.includes('@')) {
      setError('Email inválido');
    }
  };

  return (
    <div className="max-w-md">
      <Input
        label="Email"
        type="email"
        placeholder="tu@email.com"
        value={email}
        onChange={handleChange}
        onBlur={handleValidate}
        error={error}
      />
    </div>
  );
}
```

### 3. Card - Contenedor

```jsx
import { Card, Button } from 'prisma-ui-lib';

export function CardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card variant="base">
        <h2 className="text-lg font-bold">Título</h2>
        <p className="text-on-surface-variant mt-2">Contenido aquí</p>
      </Card>

      <Card variant="elevated">
        <h2 className="text-lg font-bold">Contenido Elevado</h2>
        <p className="text-on-surface-variant mt-2">Con sombra</p>
        <Button className="mt-4">Acción</Button>
      </Card>

      <Card variant="outlined">
        <h2 className="text-lg font-bold">Con Borde</h2>
        <p className="text-on-surface-variant mt-2">Efecto outlined</p>
      </Card>

      <Card variant="flat">
        <h2 className="text-lg font-bold">Plano</h2>
        <p className="text-on-surface-variant mt-2">Fondo plano</p>
      </Card>
    </div>
  );
}
```

### 4. Badge - Etiqueta de Estado

```jsx
import { Badge } from 'prisma-ui-lib';

export function BadgeExample() {
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Badge>Default</Badge>
        <Badge variant="primary">Primary</Badge>
        <Badge variant="success">Activo</Badge>
        <Badge variant="warning">Advertencia</Badge>
        <Badge variant="danger">Error</Badge>
        <Badge variant="info">Info</Badge>
      </div>

      <div className="flex gap-2">
        <Badge size="sm">Pequeño</Badge>
        <Badge size="md">Medio</Badge>
        <Badge size="lg">Grande</Badge>
      </div>

      <div className="flex gap-2">
        <Badge icon="check">Completado</Badge>
        <Badge icon="warning" variant="warning">Revisar</Badge>
      </div>
    </div>
  );
}
```

### 5. Alert - Notificación

```jsx
import { Alert } from 'prisma-ui-lib';
import { useState } from 'react';

export function AlertExample() {
  const [visible, setVisible] = useState({
    info: true,
    success: true,
    warning: true,
    error: true,
  });

  const handleClose = (type) => {
    setVisible({ ...visible, [type]: false });
  };

  return (
    <div className="space-y-3">
      {visible.info && (
        <Alert
          variant="info"
          onClose={() => handleClose('info')}
        >
          Este es un mensaje informativo
        </Alert>
      )}

      {visible.success && (
        <Alert
          variant="success"
          onClose={() => handleClose('success')}
        >
          ¡Operación completada exitosamente!
        </Alert>
      )}

      {visible.warning && (
        <Alert
          variant="warning"
          onClose={() => handleClose('warning')}
        >
          Ten cuidado con esta acción
        </Alert>
      )}

      {visible.error && (
        <Alert
          variant="error"
          onClose={() => handleClose('error')}
        >
          Ocurrió un error
        </Alert>
      )}
    </div>
  );
}
```

### 6. Modal - Diálogo Modal

```jsx
import { Modal, Button } from 'prisma-ui-lib';
import { useState } from 'react';

export function ModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
        Abrir Modal
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Diálogo de Confirmación"
        size="md"
      >
        <p className="mb-4">
          ¿Estás seguro de que deseas continuar?
        </p>
        <div className="flex gap-2 justify-end">
          <Button
            variant="outline"
            onClick={() => setIsOpen(false)}
          >
            Cancelar
          </Button>
          <Button onClick={() => setIsOpen(false)}>
            Confirmar
          </Button>
        </div>
      </Modal>
    </>
  );
}
```

### 7. Avatar - Foto de Perfil

```jsx
import { Avatar } from 'prisma-ui-lib';

export function AvatarExample() {
  const users = [
    { name: 'Juan Pérez', size: 'sm' },
    { name: 'María García', size: 'md' },
    { name: 'Carlos López', size: 'lg' },
  ];

  return (
    <div className="flex gap-4">
      {users.map((user) => (
        <div key={user.name} className="flex flex-col items-center gap-2">
          <Avatar name={user.name} size={user.size} />
          <span className="text-xs text-on-surface-variant">
            {user.name}
          </span>
        </div>
      ))}
    </div>
  );
}
```

### 8. FileUpload - Carga de Archivos

```jsx
import { FileUpload } from 'prisma-ui-lib';
import { useState } from 'react';

export function FileUploadExample() {
  const [files, setFiles] = useState([]);

  const handleFileChange = (newFiles) => {
    setFiles(newFiles);
    console.log('Archivos:', newFiles);
  };

  return (
    <FileUpload
      accept=".pdf,.docx,.doc,.xlsx"
      maxSize={5 * 1024 * 1024} // 5MB
      multiple={true}
      label="Subir Documentos"
      description="Arrastra los archivos aquí o haz clic"
      onChange={handleFileChange}
    />
  );
}
```

### 9. TextArea - Área de Texto

```jsx
import { TextArea } from 'prisma-ui-lib';
import { useState } from 'react';

export function TextAreaExample() {
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleChange = (value) => {
    setDescription(value);
    if (value.length < 10 && value.length > 0) {
      setError('Mínimo 10 caracteres');
    } else {
      setError('');
    }
  };

  return (
    <TextArea
      label="Descripción"
      placeholder="Escribe tu descripción aquí..."
      value={description}
      onChange={handleChange}
      error={error}
      required={true}
      rows={5}
      maxLength={500}
      helper="Máximo 500 caracteres"
    />
  );
}
```

### 10. Spinner - Indicador de Carga

```jsx
import { Spinner } from 'prisma-ui-lib';

export function SpinnerExample() {
  return (
    <div className="flex gap-8 justify-center">
      <div className="flex flex-col items-center gap-2">
        <Spinner size="sm" />
        <span className="text-xs">Pequeño</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <Spinner size="md" />
        <span className="text-xs">Medio</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <Spinner size="lg" />
        <span className="text-xs">Grande</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <Spinner variant="secondary" />
        <span className="text-xs">Secundario</span>
      </div>
    </div>
  );
}
```

## 🎯 Ejemplo Completo - Formulario de Login

```jsx
// LoginPage.jsx
import { useState } from 'react';
import { Button, Input, Card, Alert, Spinner } from 'prisma-ui-lib';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Simular llamada a API
      await new Promise(resolve => setTimeout(resolve, 2000));

      if (!email.includes('@')) {
        throw new Error('Email inválido');
      }

      if (password.length < 6) {
        throw new Error('La contraseña debe tener al menos 6 caracteres');
      }

      setSuccess(true);
      setEmail('');
      setPassword('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <Card variant="elevated" className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-on-surface mb-6">
          Login
        </h1>

        {success && (
          <Alert variant="success" className="mb-4">
            ¡Login exitoso!
          </Alert>
        )}

        {error && (
          <Alert variant="error" className="mb-4">
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />

          <Input
            label="Contraseña"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />

          <Button
            type="submit"
            fullWidth
            loading={loading}
            disabled={loading}
          >
            {loading ? 'Autenticando...' : 'Ingresar'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
```

## 🚀 Próximos Pasos

- Explorar más variantes y props de cada componente
- Revisar el [README.md](./README.md) para documentación completa
- Ver la [Demo App](./demo) para más ejemplos
- Ejecutar tests: `npm test`

## 💡 Tips

1. **Personalización**: Usa className con Tailwind para customizar estilos
2. **Accesibilidad**: Los componentes incluyen atributos ARIA
3. **TypeScript**: Aunque usa JSDoc, los tipos están disponibles
4. **Performance**: Los componentes están optimizados para render
5. **Responsive**: Todos los componentes son responsive por defecto

---

¡Happy coding! 🎉
