-- ============================================================
-- Base de datos - Evaluacion Final
-- Spring Boot la crea automaticamente (createDatabaseIfNotExist),
-- pero aqui esta el script por si se necesita crearla a mano.
-- ============================================================
CREATE DATABASE IF NOT EXISTS evalfinal_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE evalfinal_db;

-- Las tablas 'usuarios' y 'estudiantes' las genera Hibernate
-- automaticamente al arrancar el backend (ddl-auto=update).

-- Verificar:
SHOW TABLES;
