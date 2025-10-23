# 🍽️ OlaClick - Restaurant Orders API

Una API RESTful moderna para la gestión de órdenes de restaurante construida con **NestJS**, **PostgreSQL**, **Redis** y **BullMQ** para manejo de colas de alta performance.

## 🚀 Características Principales

- ✅ **API RESTful completa** para gestión de órdenes
- ✅ **Cache inteligente** con Redis (30 segundos TTL)
- ✅ **Procesamiento asíncrono** con BullMQ para altos volúmenes
- ✅ **Documentación automática** con Swagger/OpenAPI
- ✅ **Monitoreo de colas** con Bull Board
- ✅ **Limpieza automática** de órdenes antiguas
- ✅ **Arquitectura escalable** siguiendo principios SOLID
- ✅ **Contenerización completa** con Docker

## 📋 Requerimientos Funcionales

### 1. **Listar Órdenes Activas**
```http
GET /orders
```
- Devuelve todas las órdenes con estado diferente de "delivered"
- **Cache**: Resultado cacheado en Redis por 30 segundos
- **Performance**: Optimizado para consultas frecuentes

### 2. **Crear Nueva Orden**
```http
POST /orders
```
```json
{
  "clientName": "Ana López",
  "items": [
    { "description": "Ceviche", "quantity": 2, "unitPrice": 50 },
    { "description": "Chicha morada", "quantity": 1, "unitPrice": 10 }
  ]
}
```
- Inserta orden en estado "initiated"
- **Validaciones**: DTOs con class-validator
- **Transacciones**: Operaciones atómicas con Sequelize

### 3. **Avanzar Estado de Orden**
```http
POST /orders/:id/advance
```
- **Progreso**: `initiated` → `sent` → `delivered`
- **Auto-eliminación**: Se elimina automáticamente al llegar a "delivered"
- **Cache invalidation**: Limpia cache automáticamente

### 4. **Ver Detalle de Orden**
```http
GET /orders/:id
```
- Muestra orden completa con todos sus items
- **Relaciones**: Incluye items asociados
- **Error handling**: 404 para órdenes no encontradas

## 🔧 Endpoints Adicionales para Alto Volumen

### **Procesamiento Asíncrono con Colas**
```http
POST /orders/queue          # Crear orden con cola
POST /orders/:id/advance-queue  # Avanzar estado con cola
```

**Ventajas de las colas:**
- 🚀 **Alto rendimiento** para miles de órdenes concurrentes
- 🔄 **Procesamiento asíncrono** sin bloquear la API
- 📊 **Monitoreo en tiempo real** con Bull Board
- 🛡️ **Resiliencia** ante fallos temporales
- ⚡ **Escalabilidad horizontal** con múltiples workers

## 🏗️ Arquitectura Técnica

### **Stack Tecnológico**
- **Framework**: NestJS (TypeScript)
- **Base de Datos**: PostgreSQL con Sequelize ORM
- **Cache**: Redis con cache-manager
- **Colas**: BullMQ con Redis como broker
- **Contenerización**: Docker + Docker Compose
- **Documentación**: Swagger/OpenAPI
- **Monitoreo**: Bull Board para colas

### **Principios SOLID Implementados**
- ✅ **Single Responsibility**: Cada clase tiene una responsabilidad específica
- ✅ **Open/Closed**: Extensible mediante interfaces
- ✅ **Liskov Substitution**: Repository pattern con inyección de dependencias
- ✅ **Interface Segregation**: Interfaces específicas y bien definidas
- ✅ **Dependency Inversion**: Inyección de dependencias con tokens

### **Patrones de Diseño**
- 🏭 **Repository Pattern**: Abstracción de acceso a datos
- 🔄 **Dependency Injection**: Gestión de dependencias
- 🎯 **Strategy Pattern**: Diferentes estrategias de procesamiento
- 📝 **DTO Pattern**: Transferencia de datos tipada

## 🐳 Instalación y Ejecución

### **Opción 1: Docker Compose (Recomendado)**

```bash
# Clonar el repositorio
git clone <repository-url>
cd olaclick

# Ejecutar con Docker Compose
docker-compose up -d

# Ver logs
docker-compose logs -f app

# Parar servicios
docker-compose down
```

### **Opción 2: Desarrollo Local**

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env

# Ejecutar en modo desarrollo
npm run start:dev

# Ejecutar tests
npm run test
npm run test:e2e
```

### **Variables de Entorno**

```env
# App
NODE_ENV=development
PORT=3000

# Database
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USERNAME=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DATABASE=olaclick
SEQUELIZE_DIALECT=postgres

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redis_password
REDIS_TTL=3600

# Bull Board
BULL_BOARD_USER=admin
BULL_BOARD_PASSWORD=admin123
```

## 📚 Documentación de la API

### **Swagger UI**
Una vez ejecutando la aplicación, accede a:
- **Documentación**: http://localhost:3000/olaclick/docs

<img src="src/assets/1.png" alt="Swagger UI de OlaClick" width="80%"/> 

- **Bull Board**: http://localhost:3000/admin/queues (admin/admin123)

<img src="src/assets/2.png" alt="Bull Board: Resumen de Colas" width="70%"/> 
<img src="src/assets/3.png" alt="Bull Board: Detalle de Jobs Activos" width="70%"/>
<img src="src/assets/4.png" alt="Bull Board: Detalle de Jobs Completados" width="70%"/>

### **Ejemplos de Uso**

#### **Crear Orden**
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{
    "clientName": "Juan Pérez",
    "items": [
      {"description": "Ceviche", "quantity": 2, "unitPrice": 50},
      {"description": "Chicha morada", "quantity": 1, "unitPrice": 10}
    ]
  }'
```

#### **Listar Órdenes Activas**
```bash
curl http://localhost:3000/orders
```

#### **Avanzar Estado de Orden**
```bash
curl -X POST http://localhost:3000/orders/1/advance
```

#### **Crear Orden con Cola (Alto Volumen)**
```bash
curl -X POST http://localhost:3000/orders/queue \
  -H "Content-Type: application/json" \
  -d '{
    "clientName": "María García",
    "items": [
      {"description": "Lomo Saltado", "quantity": 1, "unitPrice": 35}
    ]
  }'
```

## 🧪 Testing

### **Ejecutar Tests**

```bash
# Tests unitarios
npm run test

# Tests e2e
npm run test:e2e

# Coverage
npm run test:cov

# Tests con Docker
docker-compose -f docker-compose.test.yml up --abort-on-container-exit
```

### **Cobertura de Tests**
- ✅ **OrdersController**: Tests completos de endpoints
- ✅ **OrdersService**: Tests de lógica de negocio
- ✅ **Cache Integration**: Tests de invalidación de cache
- ✅ **Queue Processing**: Tests de procesamiento asíncrono
- ✅ **Error Handling**: Tests de manejo de errores

## 🔍 Monitoreo y Observabilidad

### **Bull Board Dashboard**
- **URL**: http://localhost:3000/admin/queues
- **Credenciales**: admin / admin123
- **Funcionalidades**:
  - 📊 Monitoreo de colas en tiempo real
  - 🔄 Estado de jobs (waiting, active, completed, failed)
  - 📈 Métricas de rendimiento
  - 🛠️ Gestión manual de jobs

### **Logging**
- 📝 **Request/Response**: Logging detallado de todas las peticiones
- ⚠️ **Error Tracking**: Captura y logging de errores
- 🔍 **Performance**: Tiempo de respuesta de endpoints
- 📊 **Cache**: Logs de hit/miss de cache

### **Health Checks**
```bash
# Health check endpoint
curl http://localhost:3000/health
```

**Respuesta del Health Check:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "uptime": 123.456,
  "database": "connected",
  "redis": "connected"
}
```

**Estados posibles:**
- `status`: `"ok"` (aplicación saludable) o `"error"` (problemas detectados)
- `database`: `"connected"` o `"disconnected"`
- `redis`: `"connected"` o `"disconnected"`
- `uptime`: Tiempo de ejecución de la aplicación en segundos
- `timestamp`: Momento de la verificación en formato ISO

## 🚀 Escalabilidad y Performance

### **Optimizaciones Implementadas**

1. **Cache Inteligente**
   - TTL de 30 segundos para consultas frecuentes
   - Invalidación automática en operaciones de escritura
   - Cache distribuido con Redis

2. **Procesamiento Asíncrono**
   - BullMQ para manejo de colas de alta performance
   - Workers escalables horizontalmente
   - Retry automático en caso de fallos

3. **Base de Datos**
   - Índices optimizados en campos críticos
   - Transacciones para consistencia de datos
   - Soft delete para auditoría

4. **Arquitectura Modular**
   - Separación clara de responsabilidades
   - Inyección de dependencias
   - Interfaces para testing y extensibilidad

### **Escalabilidad Horizontal con Colas**

#### **Ventajas del Procesamiento con Colas**
- 🔄 **Escalado Horizontal**: Múltiples instancias procesando órdenes independientemente
- ⚡ **Sin Bloqueos**: Las creaciones de órdenes no bloquean la API principal
- 🛡️ **Resiliencia**: Si una instancia falla, otras continúan procesando
- 📊 **Distribución de Carga**: Redis distribuye jobs entre workers automáticamente
- 🔧 **Auto-scaling**: Escalado automático basado en métricas de cola

- ⚡ **Response Time**: < 100ms para endpoints cacheados
- 🔄 **Throughput**: Soporte para miles de órdenes concurrentes
- 📊 **Queue Processing**: Procesamiento asíncrono sin bloqueos
- 🛡️ **Resilience**: Recuperación automática ante fallos
- 🌐 **WebSocket**: Notificaciones en tiempo real vía Redis Pub/Sub

## 🔧 Consideraciones Técnicas

### **Desacoplamiento del Framework**
- **Repository Pattern**: Abstracción completa de acceso a datos
- **Interface Segregation**: Contratos bien definidos
- **Dependency Injection**: Fácil testing y extensibilidad
- **Domain Logic**: Lógica de negocio independiente del framework

### **Escalabilidad para Miles de Órdenes Concurrentes**
1. **Horizontal Scaling**: Múltiples instancias de la aplicación
2. **Queue Workers**: Workers escalables independientemente
3. **Database Sharding**: Particionado por regiones o fechas
4. **Cache Distribution**: Redis Cluster para cache distribuido
5. **Load Balancing**: Nginx o AWS ALB para distribución de carga
6. **WebSocket Scaling**: Redis Pub/Sub para notificaciones distribuidas

### **Ventajas de Redis en este Contexto**
- ⚡ **Performance**: Sub-milisegundo latency
- 🔄 **Pub/Sub**: Comunicación en tiempo real
- 📊 **Data Structures**: Optimizado para diferentes tipos de datos
- 🛡️ **Persistence**: Durabilidad de datos configurable
- 🌐 **Clustering**: Escalabilidad horizontal

### **Alternativas a Redis**
- **Memcached**: Para cache simple (sin pub/sub)
- **Apache Kafka**: Para streaming de eventos
- **RabbitMQ**: Para colas complejas con routing
- **AWS ElastiCache**: Redis/Self-managed en la nube

## 📁 Estructura del Proyecto

```
src/
├── orders/                    # Módulo de órdenes
│   ├── dto/                   # Data Transfer Objects
│   ├── entities/              # Entidades de base de datos
│   ├── interfaces/            # Contratos y tipos
│   ├── processors/             # Procesadores de colas
│   ├── repositories/          # Implementaciones de repositorio
│   ├── services/              # Servicios de negocio
│   ├── orders.controller.ts    # Controlador REST
│   ├── orders.service.ts      # Lógica de negocio
│   └── orders.module.ts       # Módulo de órdenes
├── common/                    # Módulos compartidos
│   ├── config/                # Configuración
│   ├── filters/               # Filtros de excepción
│   ├── interceptors/          # Interceptors
│   └── queues/                # Servicios de colas
├── app.module.ts              # Módulo principal
└── main.ts                    # Punto de entrada
```

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

- **Alejandro Pulido Rubio** - *Desarrollo completo* - [@alejopulidor](https://github.com/alejopulidor)

## 🙏 Agradecimientos

- [NestJS](https://nestjs.com/) - Framework progresivo de Node.js
- [Sequelize](https://sequelize.org/) - ORM para Node.js
- [BullMQ](https://bullmq.io/) - Sistema de colas para Node.js
- [Redis](https://redis.io/) - Base de datos en memoria

---

**¡Disfruta construyendo con OlaClick! 🚀**
