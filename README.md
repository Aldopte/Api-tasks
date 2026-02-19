# API Tasks

API REST para gestionar tareas y etiquetas, construida con Express.js y MySQL usando una arquitectura de casos de uso (Clean Architecture).

## Contenido

- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
  - [1. Configurar Variables de Entorno](#1-configurar-variables-de-entorno)
  - [2. Configurar Docker](#2-configurar-docker)
  - [3. Instalar Dependencias de Node.js](#3-instalar-dependencias-de-nodejs)
  - [4. Configurar Postman](#4-configurar-postman)
- [Ejecutar el Proyecto](#ejecutar-el-proyecto)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Endpoints Disponibles](#endpoints-disponibles)

## Requisitos Previos

Asegúrate de tener instalado en tu sistema:

- **Node.js** (v14 o superior) - [Descargar](https://nodejs.org/)
- **npm** (generalmente viene con Node.js)
- **Docker** y **Docker Compose** - [Descargar](https://www.docker.com/products/docker-desktop)
- **Git** (opcional, para clonar el repositorio)

## Instalación

### 1. Configurar Variables de Entorno

Las variables de entorno se cargan desde un archivo `.env` en la raíz del proyecto. Sigue estos pasos:

#### Paso 1: Crear el archivo `.env`

Copia el archivo de ejemplo `.env.example` y crea un archivo `.env`:

```bash
cp .env.example .env
```

#### Paso 2: Editar el archivo `.env`

Abre el archivo `.env` que acabas de crear y configura las siguientes variables según tu entorno:

```env
# Configuración de la Base de Datos
DB_HOST=localhost          # Host donde corre MySQL
DB_USER=tasks_user         # Usuario de MySQL (del docker-compose)
DB_PASSWORD=tasks_pass     # Contraseña de MySQL (del docker-compose)
DB_NAME=tasks_db           # Nombre de la base de datos
```

**Nota:** Los valores predeterminados coinciden con la configuración del `docker-compose.yml`. Si cambias los valores en Docker Compose, actualiza también estas variables.

**Valores de Referencia (docker-compose.yml):**
- `MYSQL_ROOT_PASSWORD`: root
- `MYSQL_DATABASE`: tasks_db
- `MYSQL_USER`: tasks_user
- `MYSQL_PASSWORD`: tasks_pass
- Puerto MySQL: 3317 (mapeado al 3306 del contenedor)

---

### 2. Configurar Docker

La base de datos MySQL corre en un contenedor Docker. Sigue estos pasos:

#### Paso 1: Iniciar los servicios con Docker Compose

Desde la raíz del proyecto, ejecuta:

```bash
docker-compose up -d
```

Este comando:
- Descargará la imagen de MySQL 8.0 (si no la tienes)
- Creará un contenedor llamado `tasks_mysql`
- Configurará la base de datos con el nombre `tasks_db`
- Creará un usuario `tasks_user` con contraseña `tasks_pass`
- Mapeará el puerto 3317 de tu máquina al puerto 3306 del contenedor
- Montará un volumen para persistencia de datos

#### Paso 2: Verificar que el contenedor está corriendo

```bash
docker-compose ps
```

Deberías ver algo como:

```
NAME          COMMAND                 SERVICE   STATUS      PORTS
tasks_mysql   "docker-entrypoint.s…"  mysql     Up 2 hours  0.0.0.0:3317->3306/tcp
```

#### Paso 3: Detener los servicios (cuando termines)

```bash
docker-compose down
```

**Nota:** Si existe un archivo `init.sql` en la raíz, se ejecutará automáticamente al crear el contenedor para inicializar las tablas.

---

### 3. Instalar Dependencias de Node.js

Una vez que Docker está configurado, instala las dependencias del proyecto:

```bash
npm install
```

Este comando:
- Lee el archivo `package.json`
- Descarga todas las dependencias necesarias
- Las instala en la carpeta `node_modules/`

Para verificar que la instalación fue exitosa, puedes revisar la carpeta `node_modules/` o ejecutar:

```bash
npm list
```

---

### 4. Configurar Postman

Usa Postman para probar los endpoints de la API. Sigue estos pasos:

#### Paso 1: Abrir Postman

Descarga e instala [Postman](https://www.postman.com/downloads/) si aún no lo tienes.

#### Paso 2: Importar la Colección de Postman

- Abre Postman
- Haz clic en **Import** (esquina superior izquierda)
- Selecciona **Choose Files**
- Navega a la carpeta `postman/` del proyecto
- Selecciona el archivo `tasks-api-collection.json`
- Haz clic en **Open** (o doble clic en el archivo)
- Confirm que deseas importar la colección

#### Paso 3: Verificar la Colección

La colección importada en Postman contendrá todos los endpoints de la API organizados:

- **Tasks**
  - GET /tasks - Obtener todas las tareas
  - POST /tasks - Crear una nueva tarea
  - PATCH /tasks/:id - Actualizar estado de una tarea
  - DELETE /tasks/:id - Eliminar una tarea

- **Tags**
  - GET /tags - Obtener todas las etiquetas

#### Paso 4: Configurar la URL Base (Opcional)

Si los endpoints no tienen configurada la URL base:

- Selecciona la colección "API Tasks"
- Haz clic en **Variables**
- Agrega una variable llamada `baseUrl` con el valor `http://localhost:3000` (o el puerto donde corre tu servidor)

---

## Ejecutar el Proyecto

Una vez completados todos los pasos de instalación, puedes ejecutar el servidor:

### Opción 1: Ejecución Normal

```bash
npm start
```

O si no hay un script `start` configurado, ejecuta directamente:

```bash
node src/infraestructura/express/app.js
```

### Opción 2: Ejecución en Modo Desarrollo (con nodemon)

Si tienes `nodemon` instalado globalmente:

```bash
nodemon src/infraestructura/express/app.js
```

Esto reiniciará automáticamente el servidor cuando detecte cambios en los archivos.

### Verificar que la API está corriendo

Una vez iniciado el servidor, deberías ver un mensaje indicando que está escuchando en un puerto (generalmente 3000 o 5000).

Abre tu navegador o Postman y accede a:

```
http://localhost:3000
```

Si ves una respuesta o cualquier contenido, ¡la API está funcionando!

---

## Estructura del Proyecto

```
Api-tasks/
├── src/
│   ├── adapters/
│   │   ├── http/              # Rutas de Express
│   │   │   ├── task.routes.js
│   │   │   └── tag.routes.js
│   │   └── repositories/       # Acceso a datos (MySQL)
│   │       ├── task.repository.js
│   │       └── tag.repository.js
│   ├── applications/
│   │   └── usecases/          # Lógica de negocio
│   │       ├── create-task.usecase.js
│   │       ├── delete-task.usecase.js
│   │       ├── get-tags.usecase.js
│   │       ├── get-tasks.usecase.js
│   │       └── update-task-status.usecase.js
│   ├── infraestructura/
│   │   └── express/           # Configuración de Express
│   │       └── app.js
│   └── utils/
│       └── mysql/             # Cliente de MySQL
│           └── client.js
├── postman/
│   └── tasks-api-collection.json  # Colección de Postman
├── .env.example               # Ejemplo de variables de entorno
├── .env                       # Variables de entorno (no versionado)
├── docker-compose.yml         # Configuración de Docker
├── package.json               # Dependencias del proyecto
└── README.md                  # Este archivo
```

### Explicación de Capas

- **Adapters**: Interfaces externas (rutas HTTP, acceso a base de datos)
- **Applications**: Casos de uso y lógica de negocio
- **Infrastructure**: Configuración del framework (Express, MySQL)
- **Utils**: Herramientas y utilidades compartidas



