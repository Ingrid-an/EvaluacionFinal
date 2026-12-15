# Evaluacion Final - Gestion de Estudiantes (Fullstack)

**Curso:** Desarrollo de Aplicaciones Web (IS093A) - UNCP
**Stack:** Java (Spring Boot) + MySQL + React (Vite) + JWT
**Autor(es):** Ingrid Ivette Andrade Egoavil / (pareja)
**Autor(es):** Mauricio Paolo Vega Sanabria / (pareja)

Aplicacion web con autenticacion JWT y un CRUD completo de estudiantes.
Cubre las 5 preguntas del examen (20 puntos).

---

## Que cubre (mapeo con el examen)

| Pregunta | Que pide | Donde esta |
|---|---|---|
| 1 (4 pts) | Autenticacion JWT: /register, /login, generar y validar token | backend: `security/`, `controller/AuthController.java` |
| 2 (4 pts) | Entidad Estudiante (7 campos) + MySQL con Spring Data JPA | `entity/Estudiante.java`, `application.properties` |
| 3 (4 pts) | CRUD REST: GET/POST/PUT/DELETE /students | `controller/EstudianteController.java` |
| 4 (4 pts) | Frontend React: login, formulario, tabla, editar/eliminar | `frontend/src/pages/` |
| 5 (4 pts) | Integracion: Axios, JWT en LocalStorage, diseno responsive | `frontend/src/services/api.js`, `index.css` |

---

## Requisitos previos

- **Java JDK 17** (o superior)
- **MySQL** corriendo (con tu usuario root y contrasena)
- **Node.js 18+** (para el frontend React)
- IntelliJ IDEA (backend) y VS Code (frontend), o lo que prefieras

---

## PASO A PASO

### A) Backend (Spring Boot)

1. Asegurate de que **MySQL este corriendo**.
2. Abre la carpeta `backend/` en IntelliJ.
3. Revisa `src/main/resources/application.properties` y ajusta tu
   usuario/contrasena de MySQL si es distinto (por defecto root / 123456).
   > La base de datos `evalfinal_db` se crea sola; las tablas tambien.
4. Ejecuta la clase `EvalfinalApplication`.
5. Al arrancar se crea un usuario de prueba: **admin / admin123**.
6. El backend queda en `http://localhost:8080`.

### B) Frontend (React)

1. Abre una terminal en la carpeta `frontend/`.
2. Instala dependencias:
   ```
   npm install
   ```
3. Arranca:
   ```
   npm run dev
   ```
4. Abre `http://localhost:5173` en el navegador.

### C) Probar

1. En el navegador, inicia sesion con **admin / admin123** (o registrate).
2. Registra un estudiante con el formulario.
3. Veras la tabla; prueba **Editar** y **Eliminar**.
4. (Opcional) Prueba la API directo con `pruebas.rest` (extension REST Client
   de VS Code) o con Postman.

---

## Endpoints de la API

| Metodo | Ruta | Protegido | Descripcion |
|---|---|---|---|
| POST | `/api/auth/register` | No | Registrar usuario, devuelve JWT |
| POST | `/api/auth/login` | No | Login, devuelve JWT |
| GET | `/api/students` | Si (JWT) | Listar estudiantes |
| POST | `/api/students` | Si (JWT) | Crear estudiante |
| PUT | `/api/students/{id}` | Si (JWT) | Actualizar estudiante |
| DELETE | `/api/students/{id}` | Si (JWT) | Eliminar estudiante |

Las rutas protegidas exigen el header: `Authorization: Bearer <token>`.

---

## >>> PERSONALIZAR EL DISENO <<<

El diseno se cambia en **`frontend/src/index.css`**, al inicio del archivo,
en el bloque `:root { ... }`. Ahi estan las variables de color marcadas
claramente. Por ejemplo, para un tema negro + rosa pastel:

```css
:root {
  --color-primario: #e89bb0;        /* rosa pastel */
  --color-primario-hover: #d97f98;
  --color-fondo: #141418;           /* negro */
  --color-tarjeta: #1e1e26;
  --color-texto: #f5f5f7;
  --color-texto-suave: #a0a0ab;
  --color-borde: #2c2c36;
  ...
}
```
Cambia esos valores y todo el diseno se adapta solo.

---

## Programacion por pares y commits (requisito del examen)

El examen pide **minimo 10 commits** y programacion por pares. Ver el archivo
`COMMITS.md` para una guia de como dividir el trabajo en 10+ commits.
