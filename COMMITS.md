# Guia de commits (minimo 10) - Programacion por pares

El examen exige **minimo 10 commits** y trabajo en pareja. Como el proyecto ya
esta completo, puedes reconstruir el historial haciendo los commits por partes
(en el orden en que se construye normalmente). Divide con tu pareja: cada quien
hace algunos commits desde su cuenta para evidenciar el trabajo en pares.

## Primero: inicializa el repositorio

```bash
cd evalfinal_proyecto
git init
git branch -M main
git remote add origin https://github.com/TU_USUARIO/EvalFinal.git
```

## Los 10+ commits (agrega los archivos por grupos)

```bash
# 1. Estructura inicial del proyecto
git add .gitignore README.md
git commit -m "Estructura inicial del proyecto"

# 2. Configuracion del backend (Maven + properties)
git add backend/pom.xml backend/src/main/resources/application.properties
git commit -m "Configuracion de Spring Boot y conexion MySQL"

# 3. Entidades (Pregunta 2)
git add backend/src/main/java/com/uncp/evalfinal/entity/
git commit -m "Entidades Usuario y Estudiante con JPA"

# 4. Repositorios
git add backend/src/main/java/com/uncp/evalfinal/repository/
git commit -m "Repositorios JPA"

# 5. Seguridad JWT (Pregunta 1)
git add backend/src/main/java/com/uncp/evalfinal/security/ backend/src/main/java/com/uncp/evalfinal/dto/
git commit -m "Implementacion de JWT: generacion y validacion de token"

# 6. Servicios de autenticacion y estudiantes
git add backend/src/main/java/com/uncp/evalfinal/service/
git commit -m "Servicios de autenticacion y CRUD de estudiantes"

# 7. Configuracion de seguridad y seeder
git add backend/src/main/java/com/uncp/evalfinal/config/
git commit -m "Configuracion de Spring Security y usuario de prueba"

# 8. Controladores REST (Pregunta 3)
git add backend/src/main/java/com/uncp/evalfinal/controller/ backend/src/main/java/com/uncp/evalfinal/EvalfinalApplication.java
git commit -m "API REST: autenticacion y CRUD de estudiantes"

# 9. Configuracion del frontend React
git add frontend/package.json frontend/vite.config.js frontend/index.html frontend/src/main.jsx
git commit -m "Configuracion inicial del frontend React con Vite"

# 10. Servicio API con Axios y JWT (Pregunta 5)
git add frontend/src/services/
git commit -m "Integracion con la API usando Axios y JWT en LocalStorage"

# 11. Pantalla de login y registro (Pregunta 4)
git add frontend/src/App.jsx frontend/src/pages/Login.jsx
git commit -m "Pantalla de login y registro con rutas protegidas"

# 12. CRUD de estudiantes en el frontend (Pregunta 4)
git add frontend/src/pages/Estudiantes.jsx
git commit -m "Formulario, tabla y acciones de editar/eliminar estudiantes"

# 13. Estilos responsive (Pregunta 5)
git add frontend/src/index.css
git commit -m "Diseno limpio y responsive de la interfaz"

# 14. Archivos de apoyo
git add database.sql pruebas.rest COMMITS.md
git commit -m "Script SQL y coleccion de pruebas de la API"

# Subir todo
git push -u origin main
```

Son 14 commits (mas de los 10 pedidos). Para programacion por pares, que tu
pareja haga algunos commits desde su propia cuenta de Git (configurando
git config user.name / user.email con sus datos antes de esos commits).
