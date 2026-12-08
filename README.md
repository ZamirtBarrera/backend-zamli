# Backend del Sistema de Supermercado (ZAMLI)

Una API RESTful robusta construida con NestJS y Prisma para la gestión integral de un supermercado.

## 📝 Descripción del Proyecto

Este backend es el cerebro operativo de ZAMLI: centraliza la lógica de negocio para el punto de venta (POS), el inventario, la administración de clientes y el sistema de crédito (fiado). Proporciona endpoints seguros y modulares que conectan con clientes web o móviles, orquestando transacciones, control de stock y flujos financieros con consistencia basada en PostgreSQL.

## ✨ Características Principales

* **Autenticación y Roles:** Sistema seguro basado en JWT con roles (Admin, Cajero, Bodeguero).
* **Módulo POS:** Endpoint transaccional para crear ventas que actualiza el stock automáticamente.
* **Gestión de Inventario:** CRUD de productos, categorías y control de stock mínimo.
* **Sistema de Crédito (Fiado):** Gestión de cuentas de clientes, cupos de crédito, abonos y activación de intereses.
* **Base de Datos Robusta:** Esquema relacional en PostgreSQL gestionado por Prisma.

## 🛠️ Stack Tecnológico

* Node.js
* NestJS (TypeScript)
* Prisma (ORM)
* PostgreSQL
* JWT (JSON Web Tokens) para autenticación
* bcrypt

---

## 🚀 Guía de Instalación y Puesta en Marcha

Sigue estos pasos para levantar el entorno de desarrollo local.

### 1. Prerrequisitos

* Node.js (v18 o superior)
* npm
* Git
* Una instancia de PostgreSQL corriendo

### 2. Clonar el Repositorio

Clona este repositorio a tu máquina local:

```bash
git clone [URL_DEL_REPOSITORIO_SSH_O_HTTPS]
cd backend-zamli
```

### 3. Instalar Dependencias

Instala todos los paquetes de npm necesarios:

```bash
npm install
```

### 4. Configurar el Entorno (.env)

Crea un archivo `.env` en la raíz del proyecto. Puedes copiar el `.env.example` (si existe) o usar esta plantilla. Este archivo es vital para las contraseñas.

**¡Importante!** Este archivo está en el `.gitignore` y nunca debe subirse al repositorio.

```env
# Configuración de la Base de Datos (Ajusta con tus credenciales)
DATABASE_URL="postgresql://USUARIO:PASSWORD@localhost:5432/supermercado_db"

# Clave secreta para firmar los tokens JWT (Usa una frase larga y segura)
JWT_SECRET="TU_CLAVE_SECRETA_PARA_JWT"
```

### 5. Configurar la Base de Datos (Migración y Seed)

Con tu archivo `.env` listo, ejecuta los siguientes comandos de Prisma:

1. **Aplica las migraciones** (Esto crea todas las tablas en tu base de datos):

   ```bash
   npx prisma migrate dev
   ```

2. **Puebla la base de datos** (Esto crea los datos iniciales, como el usuario Admin):

   ```bash
   npx prisma db seed
   ```

---

## ▶️ Ejecutar la Aplicación

Una vez completada la instalación, puedes iniciar el servidor en modo de desarrollo (se reinicia automáticamente con cada cambio):

```bash
npm run start:dev
```

El servidor estará corriendo en `http://localhost:3000`.

## 🧪 Probar el Backend

Puedes usar Postman o Insomnia para probar los endpoints.

**Endpoint de Login (POST):** `http://localhost:3000/api/auth/login`

* Usuario Admin (creado por el seed): `admin@supermercado.com`
* Contraseña: `admin123`


