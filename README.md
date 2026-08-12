# 🚗 Mi Backend Carwash - API REST NestJS

Backend para la gestión de servicios de lavado de vehículos y agenda de citas desarrollado con **NestJS** y documentado interactivamente con **Swagger (@nestjs/swagger)**.

---

## 📌 Tabla de Contenidos
- [Características](#-características)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Ejecución del Proyecto](#-ejecución-del-proyecto)
- [Documentación Interactiva (Swagger)](#-documentación-interactiva-swagger)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Endpoints Principales](#-endpoints-principales)
- [Scripts Disponibles](#-scripts-disponibles)

---

## 🚀 Características
- ⚡ **Framework NestJS v11**: Arquitectura modular, escalable y mantenible.
- 📚 **Swagger / OpenAPI 3.0**: Documentación interactiva autogenerada y testeable directamente desde la UI (`/api/docs`).
- ✅ **Validación de Datos DTO**: Pipes de validación global mediante `class-validator` y `class-transformer`.
- 🚘 **Módulo de Servicios (`/services`)**: CRUD completo para paquetes de lavado de autos (Express, Detallado Interior, Cerámico, etc.).
- 📅 **Módulo de Citas (`/appointments`)**: Gestión de reservas, estados de atención (`PENDING`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`) y filtrados.

---

## 📋 Requisitos Previos

Asegúrate de contar con los siguientes elementos instalados en tu entorno local:

- **Node.js**: `v18.x` o superior (Recomendado `v20+`)
- **Gestor de Paquetes**: `pnpm` (recomendado) o `npm` / `yarn`
- **Git**: Para clonar el repositorio.

---

## 📦 Instalación y Configuración

Sigue estos pasos para descargar e instalar el proyecto en tu máquina local:

### 1. Clonar el repositorio
```bash
git clone <URL_DEL_REPOSITORIO>
cd mi-backend-carwash
```

### 2. Instalación de dependencias
Utiliza tu gestor de paquetes preferido:

```bash
# Con PNPM (Recomendado)
pnpm install

# Con NPM
npm install
```

---

## 🏁 Ejecución del Proyecto

### Modo Desarrollo (con auto-reload / watch mode)
```bash
# Con PNPM
pnpm start:dev

# Con NPM
npm run start:dev
```

El servidor iniciará por defecto en `http://localhost:3000`.

### Modo Producción
```bash
# 1. Compilar el proyecto TypeScript
pnpm build

# 2. Ejecutar la compilación en dist/
pnpm start:prod
```

---

## 📚 Documentación Interactiva (Swagger)

Una vez ejecutado el servidor, puedes acceder a la interfaz gráfica interactiva de Swagger donde podrás visualizar todas las rutas, DTOs de entrada, esquemas de respuesta y probar las peticiones HTTP directamente:

👉 **URL de Swagger UI**: [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

---

## 📁 Estructura del Proyecto

```text
mi-backend-carwash/
├── src/
│   ├── main.ts                    # Punto de entrada principal (Swagger, Pipes)
│   ├── app.module.ts              # Módulo raíz de la aplicación
│   ├── app.controller.ts          # Controlador raíz de prueba
│   ├── app.service.ts             # Servicio raíz
│   ├── services/                  # Módulo de Servicios de Lavado
│   │   ├── dto/                   # Data Transfer Objects (CreateServiceDto, UpdateServiceDto)
│   │   ├── entities/              # Modelo/Entidad de Servicio (CarWashService)
│   │   ├── services.controller.ts # Endpoints REST de servicios
│   │   ├── services.service.ts    # Lógica de negocio de servicios
│   │   └── services.module.ts     # Módulo NestJS de servicios
│   └── appointments/              # Módulo de Citas y Reservas
│       ├── dto/                   # DTOs de Citas (CreateAppointmentDto)
│       ├── entities/              # Entidad de Cita y Enum de estados
│       ├── appointments.controller.ts # Endpoints REST de citas
│       ├── appointments.service.ts    # Lógica de negocio de citas
│       └── appointments.module.ts     # Módulo NestJS de citas
├── test/                          # Pruebas e2e y unitarias
├── nest-cli.json                  # Configuración de la CLI de NestJS
├── package.json                   # Dependencias y scripts del proyecto
└── tsconfig.json                  # Configuración de TypeScript
```

---

## 🛣️ Endpoints Principales

### 1. Servicios de Carwash (`/services`)

| Método | Endpoint | Descripción | Swagger Tag |
| :--- | :--- | :--- | :--- |
| `GET` | `/services` | Listar todos los servicios (filtro opcional por `?category=EXPRESS`) | `Servicios de Carwash` |
| `GET` | `/services/:id` | Obtener un servicio por su ID | `Servicios de Carwash` |
| `POST` | `/services` | Crear un nuevo servicio de lavado | `Servicios de Carwash` |
| `PATCH` | `/services/:id` | Actualizar parcialmente un servicio | `Servicios de Carwash` |
| `DELETE` | `/services/:id` | Eliminar un servicio | `Servicios de Carwash` |

### 2. Citas y Reservas (`/appointments`)

| Método | Endpoint | Descripción | Swagger Tag |
| :--- | :--- | :--- | :--- |
| `GET` | `/appointments` | Listar citas (filtro opcional por `?status=PENDING`) | `Citas y Reservas` |
| `GET` | `/appointments/:id` | Obtener detalle de una cita | `Citas y Reservas` |
| `POST` | `/appointments` | Agendar una nueva cita | `Citas y Reservas` |
| `PATCH` | `/appointments/:id/status` | Actualizar el estado de la cita | `Citas y Reservas` |
| `DELETE` | `/appointments/:id` | Cancelar/Eliminar una cita | `Citas y Reservas` |

---

## 🛠️ Scripts Disponibles

En el archivo `package.json` dispones de los siguientes scripts útiles:

```bash
# Formatear código con Prettier
pnpm format

# Analizar errores de código con ESLint
pnpm lint

# Ejecutar pruebas unitarias con Jest
pnpm test

# Ver cobertura de pruebas
pnpm test:cov
```

---

## 📄 Licencia
Este proyecto es código abierto y está distribuido bajo la licencia [MIT](LICENSE).
