# 🏠 Real Estate Platform

<div align="center">
  <img src="./public/logo.svg" alt="Real Estate Platform Logo" width="120" height="120">
  
  <p align="center">
    <strong>Una plataforma moderna de bienes raíces construida con Next.js 15 y tecnologías de vanguardia</strong>
  </p>
  
  <p align="center">
    <img src="https://img.shields.io/badge/Next.js-15.3.2-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js">
    <img src="https://img.shields.io/badge/React-19.0.0-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React">
    <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
    <img src="https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white" alt="Prisma">
  </p>
</div>

---

## ✨ Características Principales

- 🎨 **Interfaz Moderna**: Diseño responsive con Tailwind CSS y componentes Radix UI
- 🗺️ **Mapas Interactivos**: Integración con Mapbox GL para visualización de propiedades
- 📱 **Mobile First**: Optimizado para dispositivos móviles con hooks personalizados
- 🎭 **Animaciones Fluidas**: Framer Motion y Tailwind CSS Animate
- 📋 **Formularios Robustos**: React Hook Form con validación Zod
- 🔄 **Estado Global**: Redux Toolkit para manejo de estado
- 🌙 **Modo Oscuro**: Soporte completo para temas claro/oscuro
- 📂 **Gestión de Archivos**: FilePond para carga de imágenes
- 🔔 **Notificaciones**: Sistema de toast con Sonner

---

## 🛠️ Stack Tecnológico

### **Frontend Core**

- **[Next.js 15.3.2](https://nextjs.org/)** - Framework React con App Router
- **[React 19.0.0](https://react.dev/)** - Biblioteca de interfaz de usuario
- **[TypeScript 5](https://www.typescriptlang.org/)** - Tipado estático para JavaScript

### **Styling & UI**

- **[Tailwind CSS 3.4.4](https://tailwindcss.com/)** - Framework CSS utility-first
- **[Radix UI](https://www.radix-ui.com/)** - Componentes primitivos accesibles
- **[Lucide React](https://lucide.dev/)** - Iconografía moderna
- **[FontAwesome](https://fontawesome.com/)** - Iconos adicionales
- **[Framer Motion](https://www.framer.com/motion/)** - Animaciones avanzadas
- **[Next Themes](https://github.com/pacocoursey/next-themes)** - Gestión de temas

### **Forms & Validation**

- **[React Hook Form](https://react-hook-form.com/)** - Gestión de formularios
- **[Zod](https://zod.dev/)** - Validación de esquemas TypeScript-first
- **[Hookform Resolvers](https://github.com/react-hook-form/resolvers)** - Integración RHF + Zod

### **State Management**

- **[Redux Toolkit](https://redux-toolkit.js.org/)** - Estado global simplificado
- **[React Redux](https://react-redux.js.org/)** - Bindings React para Redux

### **Maps & Location**

- **[Mapbox GL](https://docs.mapbox.com/mapbox-gl-js/)** - Mapas interactivos 3D

### **File Upload**

- **[FilePond](https://pqina.nl/filepond/)** - Carga de archivos moderna
- **[React FilePond](https://github.com/pqina/react-filepond)** - Wrapper React para FilePond

### **Database & ORM**

- **[Prisma](https://www.prisma.io/)** - ORM de próxima generación
- **[PostgreSQL](https://www.postgresql.org/)** - Base de datos relacional
- **[PostGIS](https://postgis.net/)** - Extensión geoespacial

### **Utilities**

- **[class-variance-authority](https://cva.style/)** - Variantes de clases CSS
- **[clsx](https://github.com/lukeed/clsx)** - Utilidad para clases condicionales
- **[tailwind-merge](https://github.com/dcastil/tailwind-merge)** - Fusión inteligente de clases
- **[date-fns](https://date-fns.org/)** - Manipulación de fechas
- **[Lodash](https://lodash.com/)** - Utilidades JavaScript

### **Development Tools**

- **[ESLint](https://eslint.org/)** - Linting de código
- **[PostCSS](https://postcss.org/)** - Transformación CSS
- **[Autoprefixer](https://github.com/postcss/autoprefixer)** - Prefijos CSS automáticos

---

## 📁 Arquitectura del Proyecto

```
client/
├── 📁 public/                          # Recursos estáticos
│   ├── 🖼️ landing-*.jpg               # Imágenes de landing page
│   ├── 🖼️ *.png                       # Iconos y elementos gráficos
│   └── 🎨 logo.svg                     # Logo principal
│
├── 📁 src/
│   ├── 📁 app/                         # App Router (Next.js 13+)
│   │   ├── 📄 layout.tsx               # Layout raíz
│   │   ├── 📄 page.tsx                 # Página principal
│   │   ├── 📄 providers.tsx            # Proveedores globales
│   │   ├── 🎨 globals.css              # Estilos globales
│   │   └── 📁 (nondashboard)/          # Grupo de rutas
│   │       ├── 📄 layout.tsx           # Layout específico
│   │       └── 📁 landing/             # Páginas de landing
│   │
│   ├── 📁 components/                  # Componentes reutilizables
│   │   ├── 📄 navbar.tsx               # Barra de navegación
│   │   └── 📁 ui/                      # Componentes de UI base
│   │       ├── 🎯 button.tsx           # Botones personalizados
│   │       ├── 📋 form.tsx             # Componentes de formulario
│   │       ├── 🃏 card.tsx             # Tarjetas de contenido
│   │       ├── 📝 input.tsx            # Campos de entrada
│   │       ├── 💬 dialog.tsx           # Modales y diálogos
│   │       ├── 📊 table.tsx            # Tablas de datos
│   │       ├── 🎛️ slider.tsx           # Controles deslizantes
│   │       ├── 🔘 checkbox.tsx         # Casillas de verificación
│   │       └── ✨ [otros componentes]  # Más componentes UI
│   │
│   ├── 📁 hooks/                       # Hooks personalizados
│   │   └── 📱 use-mobile.ts            # Detección de dispositivos móviles
│   │
│   ├── 📁 lib/                         # Utilidades y configuraciones
│   │   ├── ⚙️ constants.ts             # Constantes de la aplicación
│   │   ├── 📋 schemas.ts               # Esquemas de validación Zod
│   │   └── 🛠️ utils.ts                 # Funciones utilitarias
│   │
│   ├── 📁 state/                       # Gestión de estado
│   │   ├── 🔗 api.ts                   # Configuración API
│   │   ├── 📦 index.ts                 # Store principal
│   │   └── ⚛️ redux.tsx                # Proveedor Redux
│   │
│   └── 📁 types/                       # Definiciones TypeScript
│       └── 📋 index.d.ts               # Tipos globales
│
├── ⚙️ tailwind.config.ts               # Configuración Tailwind CSS
├── 📦 package.json                     # Dependencias y scripts
├── 🔧 postcss.config.mjs               # Configuración PostCSS
├── 📝 tsconfig.json                    # Configuración TypeScript
├── 🎨 components.json                  # Configuración shadcn/ui
└── 🔍 eslint.config.mjs                # Configuración ESLint
```

### **Backend Structure** _(asset-download/server/)_

```
server/
└── 📁 prisma/
    ├── 🗄️ schema.prisma                # Esquema de base de datos
    ├── 🌱 seed.ts                      # Datos iniciales
    └── 📁 seedData/                    # Archivos de datos semilla
        ├── 📄 application.json
        ├── 📄 lease.json
        ├── 📄 location.json
        ├── 📄 manager.json
        ├── 📄 payment.json
        ├── 📄 property.json
        └── 📄 tenant.json
```

---

## 🚀 Instalación y Configuración

### **Prerrequisitos**

- Node.js 18+
- npm o yarn
- PostgreSQL con PostGIS

### **Pasos de Instalación**

1. **Clona el repositorio**

   ```bash
   git clone <repository-url>
   cd NextApp/client
   ```

2. **Instala las dependencias**

   ```bash
   npm install
   ```

3. **Configura las variables de entorno**

   ```bash
   cp .env.example .env.local
   ```

4. **Configura la base de datos**

   ```bash
   # En el directorio server
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```

5. **Ejecuta el proyecto**
   ```bash
   npm run dev
   ```

---

## 📜 Scripts Disponibles

| Script          | Descripción                             |
| --------------- | --------------------------------------- |
| `npm run dev`   | Inicia el servidor de desarrollo        |
| `npm run build` | Construye la aplicación para producción |
| `npm run start` | Inicia el servidor de producción        |
| `npm run lint`  | Ejecuta el linter ESLint                |

---

## 🎯 Características Técnicas

### **Performance**

- ⚡ **Server Side Rendering** con Next.js App Router
- 🔄 **Static Site Generation** para páginas estáticas
- 🗜️ **Optimización automática** de imágenes
- 📦 **Code splitting** automático

### **Accesibilidad**

- ♿ **ARIA compliant** con Radix UI
- ⌨️ **Navegación por teclado** completa
- 🎨 **Alto contraste** y modo oscuro
- 📱 **Screen reader** compatible

### **SEO**

- 🔍 **Meta tags** optimizados
- 🗺️ **Sitemap** automático
- 📊 **Structured data** integrado
- 🚀 **Core Web Vitals** optimizado

---

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

## 👨‍💻 Autor

**Pegasus (Ismael Rojas)** - _Desarrollador Full Stack_

---

<div align="center">
  <p>⭐ ¡No olvides dar una estrella si te gusta el proyecto! ⭐</p>
</div>
