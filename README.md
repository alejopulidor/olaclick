# 🍽️ OlaClick - Sistema de Gestión de Restaurante

Sistema completo para la gestión de órdenes de restaurante, compuesto por un **backend API RESTful** y un **frontend moderno** construido con React.

## 🏗️ Arquitectura del Proyecto

```
olaclick/
├── 📁 backend/          # API RESTful con NestJS
├── 📁 frontend/         # Interfaz web con React + Vite
├── 🐳 docker-compose.yml    # Orquestación de contenedores
└── 📄 README.md         # Este archivo
```

## 📚 Documentación por Componentes

Cada componente del sistema tiene su propia documentación detallada:

### 🔙 **Backend API** - \`./backend/README.md\`
- **Tecnologías**: NestJS, PostgreSQL, Redis, BullMQ
- **Características**: 
  - API RESTful completa
  - Cache con Redis
  - Procesamiento asíncrono con colas
  - Documentación Swagger automática
  - Monitoreo con Bull Board

### 🎨 **Frontend Web** - \`./frontend/README.md\`
- **Tecnologías**: React, TypeScript, Vite, Tailwind CSS
- **Características**:
  - Interfaz moderna y responsive
  - Gestión visual de órdenes
  - Actualización en tiempo real
  - Formularios intuitivos

## 🚀 Ejecución Rápida

### **Opción 1: Sistema Completo (Frontend + Backend)**

```bash
# Ejecutar desde la raíz del proyecto
docker-compose up -d

# Acceder a las aplicaciones:
# Frontend: http://localhost:80
# Backend API: http://localhost:3000
# Documentación API: http://localhost:3000/olaclick/docs
# Monitoreo Colas: http://localhost:3000/admin/queues
```

### **Opción 2: Solo Backend API**

```bash
# Navegar al directorio del backend
cd backend

# Ejecutar solo los servicios del backend
docker-compose up -d

# El backend estará disponible en:
# API: http://localhost:3000
# Docs: http://localhost:3000/olaclick/docs
# Monitoreo Colas: http://localhost:3000/admin/queues
```

### **Opción 3: Solo Frontend (Modo Desarrollo)**

```bash
# Navegar al directorio del frontend
cd frontend

# Instalar dependencias y ejecutar
npm install
npm run dev

# El frontend estará en: http://localhost:5173
```

## 📸 Vista General del Sistema

### Dashboard BullMQ
<img src="preview-images/bull.png" alt="Bull Board: Resumen de Colas" width="70%"/> 
<img src="preview-images/bull2.png" alt="Bull Board: Detalle advance status" width="70%"/> 
<img src="preview-images/bull3.png" alt="Bull Board: Detalle create" width="70%"/> 

### Documentación Swagger
<img src="preview-images/docs.png" alt="Documentación Swagger" width="70%"/> 

### Frontend
<img src="preview-images/panel-dark.png" alt="Panel dark" width="70%"/> 
<img src="preview-images/panel-light.png" alt="Panel Light" width="70%"/> 
<img src="preview-images/create.png" alt="Formulario de creación" width="70%"/> 

## 🔧 Servicios y Puertos

| Servicio | URL | Puerto | Descripción |
|----------|-----|--------|-------------|
| Frontend | http://localhost:80 | 80 | Interfaz web de usuario |
| Backend API | http://localhost:3000 | 3000 | API REST principal |
| API Docs | http://localhost:3000/olaclick/docs | 3000 | Documentación Swagger |
| Bull Board | http://localhost:3000/admin/queues | 3000 | Monitoreo de colas |
| PostgreSQL | localhost | 5432 | Base de datos principal |
| Redis | localhost | 6379 | Cache y colas |

## 🐳 Docker Compose

El archivo \`docker-compose.yml\` en la raíz permite ejecutar:

- **Frontend**: Contenedor React con Vite
- **Backend**: Contenedor NestJS con Node.js
- **PostgreSQL**: Base de datos principal
- **Redis**: Cache y broker de mensajes

## 📖 Documentación Detallada

Para información específica de cada componente, consulta los README individuales:

- **[Backend Documentation](./backend/README.md)** - Guía completa de la API
- **[Frontend Documentation](./frontend/README.md)** - Guía de la interfaz web

## 🛠️ Desarrollo

### **Requisitos Previos**
- Docker y Docker Compose
- Node.js 18+ (para desarrollo local)
- npm

## 🤝 Contribución

1. Clona el repositorio
2. Consulta la documentación específica de cada componente
3. Sigue las guías de desarrollo en cada README

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver archivos \`LICENSE\` en cada componente.

## 👨‍💻 Autor

- **Alejandro Pulido Rubio** - [@alejopulidor](https://github.com/alejopulidor)

---

**¡Listo para gestionar tu restaurante con OlaClick! 🚀**