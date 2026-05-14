# CRM Romero Labs

Sistema de gestión de servicios técnicos para la empresa Romero Labs. Permite registrar, editar y eliminar servicios de clientes de forma sencilla.


# Requisitos previos

Antes de empezar, asegúrate de tener instalados:
- Node.js (descargar desde [nodejs.org](https://nodejs.org))
- XAMPP , desde hay Activar Apache y MySQL - Tendremos el Motor y la Base de datos.
- En el Xamp una ves activos , en el boton admin donde esta Sql , se abre la web donde esta alojada nuestra base de datos en phpMyAdmin.


# Estructura del proyecto

El proyecto está dividido en dos carpetas:

RomeroLabsCrm/
- BackEnd/       (Servidor - recibe y guarda datos)
-  FrontEnd/      (Interfaz - lo que ves en el navegador)


# Instalación y configuración

# 1. Configurar la Base de Datos

Abre MySQL y crea la base de datos con la tabla de clientes:

Script sql: 

CREATE DATABASE romero_labs;

USE romero_labs;

CREATE TABLE clientes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nombre VARCHAR(100) NOT NULL,
  telefono VARCHAR(20),
  equipo VARCHAR(50),
  problema TEXT,
  estado VARCHAR(50)
);


# 2. Configurar el BackEnd (Servidor)

1. Abre la terminal en la carpeta BackEnd:
   
   cd BackEnd
   

2. Instala las dependencias:
   
   npm install
   

3. Abre el archivo db.js y configura tu conexión a MySQL:
    javascript
   const conexion = mysql.createConnection({
     host: 'localhost',
     user: 'root',           // Tu usuario de MySQL
     password: 'tu_contraseña', // Tu contraseña de MySQL
     database: 'romero_labs'
   });
   

4. Levanta el servidor:
   
   npm install nodemon -g
   nodemon index.js


   ¿Qué es nodemon? Es una herramienta que reinicia automáticamente el servidor cada vez que guardas cambios. Así no tienes que detener y reiniciar manualmente. Si ves que no funciona, puedes usar:
   
   node index.js
   

   El servidor debe mostrar: 'Servidor Corriendo en puerto 3000'



# 3. Configurar el FrontEnd (Interfaz)

1. Abre otra terminal en la carpeta FrontEnd:

   cd FrontEnd


2. Instala las dependencias:
   
   npm install
   

3. Entra a la Pagina de Bootstrap, copia el link del css y el script y lo pegas en el html : index.html e instala los iconos:
   
   npm install lucide-react


4. Levanta la aplicación:

   npm run dev


   Te mostrará una URL como http://localhost:5173 - abre esa dirección en tu navegador.


# Características principales

- Ver todos los clientes - Lista completa de servicios registrados  
- Agregar cliente - Formulario para registrar nuevos servicios  
- Editar cliente - Modificar datos existentes  
- Eliminar cliente - Remover servicios de la lista  
- Interfaz moderna - Diseño limpio con Bootstrap  
- Iconos intuitivos - Símbolos visuales para acciones  



# Decisiones técnicas

# 1. Frontend con React
- Por qué: React permite crear interfaces dinámicas y reutilizables fácilmente
- Ventaja: Cambios en tiempo real sin recargar la página

# 2. Backend con Node.js + Express
- Por qué: Node.js es rápido y usa JavaScript (igual que el frontend)
- Ventaja: Todo el código en el mismo lenguaje

# 3. Bootstrap para estilos
- Por qué: Librería CSS lista para usar con componentes bonitos
- Ventaja: No necesitamos escribir CSS desde cero

# 4. Lucide-react para iconos
- Por qué: Iconos modernos y ligeros
- Ventaja: Se importan como componentes React (fácil de personalizar)

# 5. MySQL para datos
- Por qué: Base de datos confiable y fácil de usar
- Ventaja: Los datos persisten aunque cierres la aplicación

# 6. Nodemon en desarrollo
- Por qué: Reinicia automáticamente el servidor al guardar cambios
- Ventaja: Ahorra tiempo durante el desarrollo


# URLs importantes

- Backend API: http://localhost:3000
- Frontend:    http://localhost:5173`



# Endpoints disponibles

| Método | Ruta | Función |
|--------|------|---------|
| GET | /clientes | Obtiene todos los clientes |
| POST | /clientes | Crea un nuevo cliente |
| PUT | /clientes/:id | Actualiza un cliente |
| DELETE | /clientes/:id | Elimina un cliente |

