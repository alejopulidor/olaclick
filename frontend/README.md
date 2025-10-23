# 🍽️ OlaClick - Frontend React

Una interfaz moderna y responsive para visualizar y gestionar órdenes de restaurante, construida con **React**, **Vite**, **Tailwind CSS** y conectada a la API de OlaClick.

## 🚀 Características Principales

- ✅ **Interfaz moderna** con diseño responsive usando Tailwind CSS
- ✅ **Visualización en tiempo real** de órdenes activas
- ✅ **Creación de nuevas órdenes** con formulario intuitivo
- ✅ **Avance de estados** de órdenes con un click
- ✅ **Contenerización completa** con Docker
- ✅ **Integración completa** con API OlaClick

## 🛠️ Tecnologías Utilizadas

- **Frontend Framework**: React + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Icons**: Lucide
- **State Management**: React Hooks
- **Containerization**: Docker + Docker Compose

## 📱 Funcionalidades

### 🏠 **Dashboard Principal**
- Visualización de todas las órdenes activas
- Diseño de cards responsive
- Información completa: cliente, items, total, estado

### ➕ **Crear Nueva Orden**
- Formulario intuitivo con validación
- Agregar múltiples items dinámicamente
- Cálculo automático del total

### 🔄 **Gestión de Estados**
- Avance de estados con un solo click
- Estados visuales: `initiated` → `sent` → `delivered`
- Auto-eliminación de órdenes entregadas

## 🐳 Instalación y Ejecución

### **Opción 1: Docker Compose (Recomendado - Full Stack)**

```bash
# Desde la raíz del proyecto (contiene ambos: frontend y backend)
docker-compose up -d

# Acceder a la aplicación
# Frontend: http://localhost:80
# Backend: http://localhost:3000

# Ver logs del frontend
docker-compose logs -f frontend

# Parar todos los servicios
docker-compose down
```

### **Opción 2: Desarrollo Local (Solo Frontend)**

```bash
# Navegar al directorio del frontend
cd frontend

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build

# Preview de producción
npm run preview
```

### **Opción 3: Desarrollo con Backend Local**

```bash
# Terminal 1 - Backend
cd backend
npm run start:dev

# Terminal 2 - Frontend  
cd frontend
npm run dev
```

## ⚙️ Configuración

### **Variables de Entorno**

```env
# Archivo: frontend/.env
VITE_API_BASE_URL=http://localhost:3000
```

### **Puertos por Defecto**

- **Frontend**: http://localhost:80
- **Backend**: http://localhost:3000
- **API Docs**: http://localhost:3000/olaclick/docs

## 📸 Capturas de Pantalla

### Dashboard Principal
<img src="../preview-images/panel-dark.png" alt="Panel dark" width="70%"/> 
<img src="../preview-images/panel-light.png" alt="Panel Light" width="70%"/> 

### Formulario de Creación de Orden
<img src="../preview-images/create.png" alt="Formulario de creación" width="70%"/> 

## 🔌 Integración con la API

### **Endpoints Utilizados**

```typescript
// Obtener órdenes activas
GET /orders

// Crear nueva orden
POST /orders

// Avanzar estado de orden
POST /orders/:id/advance
```

### **Flujo de Datos**

1. **Carga Inicial**: \`GET /orders\` al montar el componente
2. **Crear Orden**: \`POST /orders\` con datos del formulario
3. **Avanzar Estado**: \`POST /orders/:id/advance\`


## 🚀 Deployment

### **Build de Producción**

```bash
npm run build
```

### **Docker Production**

```bash
# Build de la imagen
docker build -t olaclick-frontend .

# Ejecutar contenedor
docker run -p 5173:80 olaclick-frontend
```

## 📄 Licencia

Distribuido bajo la Licencia MIT. Ver \`LICENSE\` para más información.

## 👨‍💻 Autor

- **Alejandro Pulido Rubio** - *Desarrollo completo* - [@alejopulidor](https://github.com/alejopulidor)

---

**¡Listo para gestionar órdenes con OlaClick Frontend! 🚀**