# Prisma UI Lib

Componentes UI reutilizables para el proyecto P.R.I.S.M.A. Una librería completa de componentes React con Tailwind CSS, diseñada para ser utilizada en proyectos frontend modernos.

## Características

✨ **10 componentes UI listos para usar:**
- Button
- Input
- Card
- Badge
- Alert
- Spinner
- Modal
- Avatar
- FileUpload
- TextArea

🎨 **Basado en Tailwind CSS** con un sistema de colores consistente

📦 **Compilado con Rollup** para máxima compatibilidad

✅ **Pruebas unitarias** con Vitest

🎯 **TypeScript compatible** (tipos JSDoc)

## Instalación

### Desde NPM

```bash
npm install @luridlf/prisma-ui-lib
```

O con yarn:

```bash
yarn add @luridlf/prisma-ui-lib
```

O con pnpm:

```bash
pnpm add @luridlf/prisma-ui-lib
```

### Requisitos previos

- React ^19.0.0
- React DOM ^19.0.0
- Tailwind CSS ^3.4.0

## Configuración

### 1. Instalación de dependencias

Asegúrate de que tu proyecto tenga Tailwind CSS configurado. Si no, puedes instalarlo:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 2. Configurar Tailwind

En tu `tailwind.config.js`, asegúrate de incluir los archivos de la librería:

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./node_modules/@luridlf/prisma-ui-lib/dist/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        "on-primary-container": "#595f34",
        "surface-tint": "#5c6236",
        // ... resto de colores personalizados
      },
    },
  },
  plugins: [],
};
```

### 3. Importar estilos globales

En tu archivo principal (main.jsx o App.jsx):

```jsx
import '@luridlf/prisma-ui-lib/dist/styles.css';
```

## Uso

### Importar componentes

```jsx
import { Button, Input, Card, Badge, Alert } from '@luridlf/prisma-ui-lib';

function App() {
  return (
    <div>
      <Button variant="primary">Click me</Button>
      <Card>
        <h2>Mi tarjeta</h2>
        <p>Contenido aquí</p>
      </Card>
      <Badge variant="success">Active</Badge>
    </div>
  );
}
```

## Componentes

### Button

```jsx
<Button 
  variant="primary" // primary, secondary, outline, ghost, danger
  size="md" // sm, md, lg
  fullWidth={false}
  disabled={false}
  loading={false}
  onClick={() => {}}
>
  Click me
</Button>
```

### Input

```jsx
<Input
  label="Email"
  type="email"
  placeholder="your@email.com"
  error={null}
  icon="email"
  iconPosition="left"
  disabled={false}
/>
```

### Card

```jsx
<Card variant="base"> {/* base, elevated, outlined, flat */}
  <h2>Card Title</h2>
  <p>Card content here</p>
</Card>
```

### Badge

```jsx
<Badge 
  variant="primary" // default, primary, success, warning, danger, info
  size="md" // sm, md, lg
  icon="check"
>
  Status
</Badge>
```

### Alert

```jsx
<Alert 
  variant="info" // info, success, warning, error
  icon="info"
  onClose={() => {}}
>
  Alert message here
</Alert>
```

### Spinner

```jsx
<Spinner 
  size="md" // sm, md, lg
  variant="primary" // primary, secondary, tertiary, on-surface
/>
```

### Modal

```jsx
const [isOpen, setIsOpen] = useState(false);

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Modal Title"
  size="md" // sm, md, lg, xl, 2xl
  closeButton={true}
>
  Modal content here
</Modal>
```

### Avatar

```jsx
<Avatar 
  name="Juan Pérez"
  size="md" // xs, sm, md, lg, xl
/>
```

### FileUpload

```jsx
<FileUpload
  accept=".pdf,.docx,.doc"
  maxSize={10 * 1024 * 1024}
  multiple={false}
  label="Upload Document"
  description="Drag or click to select"
  onChange={(files) => console.log(files)}
/>
```

### TextArea

```jsx
<TextArea
  label="Description"
  placeholder="Enter text..."
  value=""
  onChange={(value) => {}}
  error=""
  required={false}
  rows={4}
  maxLength={500}
  disabled={false}
  helper="Helper text"
/>
```

## Desarrollo

### Instalación local

```bash
git clone https://github.com/luridlf/prisma-ui-lib.git
cd prisma-ui-lib
npm install
```

### Comandos disponibles

```bash
# Construir la librería
npm run build

# Modo watch para desarrollo
npm run dev

# Ejecutar pruebas
npm run test

# Ver pruebas en interfaz UI
npm run test:ui

# Ejecutar demo
npm run demo

# Construir demo
npm run demo:build
```

### Estructura del proyecto

```
prisma-ui-lib/
├── src/
│   ├── components/
│   │   └── ui/          # Componentes principales
│   ├── styles/
│   │   └── index.css    # Estilos globales
│   ├── test/            # Tests
│   └── index.js         # Entry point
├── demo/                # Aplicación demo con Vite
├── dist/                # Build output
├── rollup.config.js     # Config de Rollup
├── vitest.config.js     # Config de Vitest
├── package.json
└── tailwind.config.js
```

## Publicación en NPM

### Prerequisitos

1. Tener una cuenta en [npmjs.com](https://www.npmjs.com)
2. Tener Git configurado
3. Estar logged en npm

### Pasos para publicar

#### 1. Login en NPM

```bash
npm login
# Ingresa tu usuario: luridlf
# Ingresa tu contraseña
# Ingresa tu email registrado
```

#### 2. Versión del package

Actualiza la versión en `package.json` o usa npm version:

```bash
npm version patch   # 1.0.0 -> 1.0.1 (fix)
npm version minor   # 1.0.0 -> 1.1.0 (feature)
npm version major   # 1.0.0 -> 2.0.0 (breaking)
```

#### 3. Construir la librería

```bash
npm run build
```

#### 4. Verificar que el build es correcto

```bash
# Revisar que dist/ tenga los archivos necesarios
ls -la dist/
# Debe contener: index.js, index.esm.js, index.d.ts, styles.css
```

#### 5. Publicar en NPM

```bash
npm publish
```

Si quieres publicar como scoped package:

```bash
npm publish --access public
```

#### 6. Verificar la publicación

```bash
# En npmjs.com:
https://www.npmjs.com/package/prisma-ui-lib

# O en terminal:
npm view prisma-ui-lib
npm info prisma-ui-lib@1.0.0
```

### Publicación automática (Opcional)

Para automatizar la publicación con GitHub Actions:

1. Crea un token en [npmjs.com](https://www.npmjs.com)
2. Agrega el token como secret en GitHub (NPM_TOKEN)
3. Crea un workflow `.github/workflows/publish.yml`

```yaml
name: Publish

on:
  release:
    types: [created]

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://registry.npmjs.org'
      - run: npm install
      - run: npm run build
      - run: npm publish
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

## Actualizar la librería

Cuando realices cambios:

1. Modifica los archivos en `src/`
2. Ejecuta tests: `npm test`
3. Construye: `npm run build`
4. Incrementa versión: `npm version minor`
5. Publica: `npm publish`

## Ejemplo de uso en un proyecto React + Vite

```jsx
// main.jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import '@luridlf/prisma-ui-lib/dist/styles.css' // Importar estilos
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// App.jsx
import { Button, Card, Input, Badge } from '@luridlf/prisma-ui-lib'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Card>
      <h1>Mi Aplicación</h1>
      <Input label="Nombre" placeholder="Tu nombre" />
      <Button onClick={() => setCount(count + 1)}>
        Clicks: {count}
      </Button>
      <Badge variant="success">Active</Badge>
    </Card>
  )
}

export default App
```

## Troubleshooting

### Los estilos no se aplican

Asegúrate de:
1. Importar `prisma-ui-lib/dist/styles.css`
2. Incluir los archivos de la librería en `tailwind.config.js` content
3. Tener Tailwind CSS instalado

### Los componentes no renderean

Verifica que:
1. React y React DOM están instalados
2. Los componentes están importados correctamente
3. Envuelves tu app en un proveedor de React si es necesario

### Problemas de versión de React

Esta librería requiere React ^19.0.0. Asegúrate de que tu proyecto también usa una versión compatible:

```bash
npm list react
npm install react@^19 react-dom@^19
```

## Contribuir

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## License

MIT

## Autor

**luridlf**
- GitHub: [@luridlf](https://github.com/luridlf)
- NPM: [@luridlf](https://www.npmjs.com/~luridlf)

## Changelog

### 1.0.0 (Inicial)
- Lanzamiento inicial
- 10 componentes principales
- Integración con Tailwind CSS
- Pruebas unitarias
- Demo app incluida
