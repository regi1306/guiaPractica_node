// Importamos el paquete 'pg' que nos permite conectarnos a PostgreSQL
import pkg from 'pg';

// Importamos dotenv para leer las variables de entorno desde el archivo .env
import dotenv from 'dotenv';

// Cargamos las variables de entorno
dotenv.config();

// Extraemos la clase Pool de 'pg', que se encarga de manejar un grupo de conexiones
const { Pool } = pkg;

// Creamos y exportamos un pool de conexión reutilizable
export const pool = new Pool({
user: process.env.DB_USER,
host: process.env.DB_HOST,
password: process.env.DB_PASSWORD, // Contraseña de la BD
database: process.env.DB_NAME, // Nombre de la BD
port: process.env.DB_PORT // Puerto en el que escucha PostgreSQL
});

console.log(process.env.DB_PASSWORD);