## RED SOCIAL 

## Descripción General

Este proyecto corresponde al desarrollo de una aplicación tipo red social, realizada como prueba técnica.
El objetivo principal es demostrar el uso de tecnologías de backend, frontend, base de datos y contenedores, integradas en una aplicación funcional.

La aplicación permite a los usuarios iniciar sesión, visualizar publicaciones y crear nuevas publicaciones.


## Tecnologías Utilizadas: 

## Backend (/Api)
    -Node.js
    -Express.js
    -Sequelize ORM
    -PostgreSQL
    -JSON Web Tokens (JWT)

## Frontend (/Client)

    -React
    -Context API
    -Fetch API 
    
## Estructura del Proyecto

    redsocial/
    ├── Api/              # Backend (Node.js + Express)
    ├── Client/           # Frontend (React)


## Instalación del Proyecto

Requisitos Previos

Antes de ejecutar el proyecto, es necesario contar con:

    Node.js instalado

    Docker y Docker Compose instalados

    Git para clonar el repositorio

## Pasos de Instalación

Clonar el repositorio desde GitHub

git clone https://github.com/Geovanny89/redsocial.git

## Ubicarse en la carpeta raíz del proyecto

cd redsocial

Configurar el archivo .env

Crear y configurar el archivo .env con las variables necesarias para la conexión a la base de datos y el servidor backend.

## Levantar el backend y la base de datos con Docker

docker compose up --build

Esperar a que los contenedores se inicialicen correctamente

El backend quedará disponible una vez se muestre en consola el mensaje de conexión exitosa a la base de datos.

## Ejecutar el frontend de forma local

## En una nueva terminal:

cd Client

npm install

npm run dev

## Acceder a la aplicación

Abrir el navegador y acceder a la URL indicada por Vite, normalmente:

http://localhost:5173

## Funcionamiento General
Autenticación

El sistema utiliza autenticación mediante JSON Web Tokens (JWT).

## Flujo de login:

El usuario envía sus credenciales.

El backend valida el correo y la contraseña.

Si son correctos, se genera un token JWT.

Nota: En este proyecto no se implementaron rutas protegidas.
El token se genera.

## Publicaciones

El sistema de publicaciones permite:

Ver publicaciones existentes.

Crear nuevas publicaciones con:

Mensaje

Fecha automática de publicación

## Usuario asociado

🗄️ Base de Datos y Seeder

Al iniciar el backend, se ejecuta un seeder automático que:

Crea usuarios de prueba.

Genera al menos una publicación por cada usuario.

Esto permite probar la aplicación inmediatamente sin necesidad de registrar datos manualmente.
