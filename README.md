# 🎓 Politutorias API

Plataforma de tutorías online para la comunidad EPN. Permite a tutores publicar ofertas académicas y a estudiantes buscar y contratar servicios de tutoría.

## 📋 Requisitos Previos

Asegúrate de tener instalados:

- **Node.js** >= 18 (recomendado: 20 LTS)
- **npm** >= 9 o **yarn** >= 3
- **Docker** y **Docker Compose** (para bases de datos y servicios)
- **Git**

Verifica las versiones:
```bash
node --version    # v18.x o superior
npm --version     # 9.x o superior
docker --version  # Docker version 20.x o superior
```

## 🚀 Instalación y Configuración

### 1. Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/politutorias.git
cd politutorias
```

### 2. Instalar Dependencias

```bash
npm install
# o si usas yarn:
yarn install
```

### 3. Configurar Variables de Entorno

Copia el archivo de plantilla:
```bash
cp .env.template .env
```

El archivo `.env` debe contener:
```env
# Base de Datos PostgreSQL
DB_PASSWORD=MySecretPassword2
DB_NAME=politutorias
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres

# Azure Storage (Azurite)
AZURE_STORAGE_CONNECTION_STRING=DefaultEndpointsProtocol=http;AccountName=devstoreaccount1;AccountKey=Eby8vdM02xNOcqFlqUwJPLlmEtlCDXJ1OUzFT50uSRZ6IFsuFq2UVErCz4I6tq/K1SZFPTOtr/KBHBeksoGMGw==;BlobEndpoint=http://127.0.0.1:10000/devstoreaccount1;
AZURE_STORAGE_CONTAINER_NAME_OFFERS=tutorias-imagenes
AZURE_STORAGE_CONTAINER_NAME_PROFILES=tutor-perfiles

# JWT Tokens
JWT_SECRET=MySecretPassword1
JWT_REFRESH_SECRET=MySecretPassword3

# Seed API
SEED_API_KEY=super-clave-secreta-para-seed

# Puerto de la Aplicación (opcional)
PORT=3000
```

⚠️ **NOTA:** Estas son credenciales de desarrollo. **Nunca** uses credenciales reales en `.env`.

### 4. Levantar Servicios con Docker Compose

Asegúrate de tener Docker Desktop ejecutándose.

```bash
# Inicia PostgreSQL y Azurite
docker compose up -d

# Verifica que los servicios estén corriendo
docker compose ps

# Debería mostrar:
# NAME                  STATUS
# politutorias_db       Up (healthy)
# azurite_simulator     Up
```

Para ver logs en tiempo real:
```bash
docker compose logs -f
```

Para detener los servicios:
```bash
docker compose down

# Para detener y eliminar volúmenes (cuidado: borra datos):
docker compose down -v
```

## 🏃 Ejecutar la Aplicación

### Desarrollo (con hot reload)

```bash
npm run start:dev
# o
yarn start:dev
```

Deberías ver:
```
[Nest] ✓ Starting Nest application...
✓ AppModule dependencies initialized
✓ AuthController routes mapped
✓ OfertasController routes mapped
🚀 Application is running on: http://localhost:3000
📚 API Documentation available at: http://localhost:3000/api/docs
```

### Producción

```bash
npm run build
npm run start:prod
# o
yarn build
yarn start:prod
```

## 📚 Acceder a la Documentación OpenAPI (Swagger)

Una vez que la aplicación esté ejecutándose, abre tu navegador en:

```
http://localhost:3000/api/docs
```

### Funcionalidades en Swagger:

✅ **Vista interactiva de todos los endpoints**
✅ **Esquemas de Request/Response** con ejemplos JSON
✅ **Códigos de error** documentados (400, 401, 409, 500)
✅ **Prueba endpoints directamente** desde el navegador
✅ **Exportar especificación OpenAPI** en JSON/YAML

### Captura de pantalla (descripción):
En Swagger verás:
- Sección **auth** con POST `/api/auth/register`, `/api/auth/login`, `/api/auth/demo-login`
- Sección **ofertas** con POST `/api/ofertas`
- Cada endpoint muestra: descripción, parámetros, ejemplo de respuesta exitosa y códigos de error

## 🧪 Ejecutar Tests

### Tests Unitarios

```bash
npm test
# o modo watch (rerun en cada cambio):
npm run test:watch
# o cobertura:
npm run test:cov
```

### Tests E2E

```bash
npm run test:e2e
```

## 📁 Estructura del Proyecto

```
src/
├── auth/
│   ├── dto/
│   │   ├── create-user.dto.ts          # Validación: registro
│   │   ├── login-request.dto.ts        # Validación: login
│   │   ├── demo-login-request.dto.ts   # Validación: demo-login
│   │   ├── register-success.response.ts # Respuesta: registro
│   │   └── login-response.dto.ts       # Respuesta: login
│   ├── auth.controller.ts              # Endpoints: /api/auth/*
│   ├── auth.service.ts                 # Lógica: autenticación y JWT
│   ├── auth.controller.spec.ts         # Tests: controlador
│   └── auth.service.spec.ts            # Tests: servicio
│
├── ofertas/
│   ├── dto/
│   │   └── create-oferta.dto.ts        # Validación: crear oferta
│   ├── entities/
│   │   ├── oferta.entity.ts            # Modelo: oferta
│   │   └── tema.entity.ts              # Modelo: tema
│   ├── ofertas.controller.ts           # Endpoints: /api/ofertas/*
│   ├── ofertas.service.ts              # Lógica: ofertas
│   ├── ofertas.controller.spec.ts      # Tests: controlador
│   └── ofertas.service.spec.ts         # Tests: servicio
│
├── app.controller.ts                   # Endpoint raíz: GET /
├── app.service.ts
├── app.module.ts                       # Módulo principal + configuración
└── main.ts                             # Punto de entrada + Swagger setup

docker-compose.yml                      # Servicios: PostgreSQL, Azurite
.env                                    # Variables de entorno (no committear)
.env.template                           # Plantilla de .env
```

## 🔌 Endpoints Disponibles

### Autenticación (`/api/auth`)

| Método | Ruta          | Descripción                      | Auth |
|--------|---------------|----------------------------------|------|
| POST   | `/register`   | Registrar nuevo usuario          | ❌   |
| POST   | `/login`      | Iniciar sesión (retorna JWT)     | ❌   |
| POST   | `/demo-login` | Login demo para Estudiante/Tutor | ❌   |

**Ejemplo: Registro**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombreCompleto": "Juan Pérez",
    "correoElectronico": "juan@ejemplo.com",
    "contrasena": "Password123456"
  }'
```

**Respuesta (201 Created):**
```json
{
  "message": "Usuario registrado exitosamente",
  "user": {
    "id": "uuid-123",
    "email": "juan@ejemplo.com",
    "nombre": "Juan Pérez"
  }
}
```

**Ejemplo: Login**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "juan@ejemplo.com",
    "password": "Password123456"
  }'
```

**Respuesta (200 OK):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid-123",
    "email": "juan@ejemplo.com",
    "role": "estudiante"
  }
}
```

**Ejemplo: Demo Login**
```bash
curl -X POST http://localhost:3000/api/auth/demo-login \
  -H "Content-Type: application/json" \
  -d '{ "role": "estudiante" }'
```

### Ofertas (`/api/ofertas`)

| Método | Ruta | Descripción                  | Auth |
|--------|------|------------------------------|------|
| POST   | `/`  | Crear oferta de tutoría      | ❌*  |

*En producción requeriría JWT válido.

**Ejemplo: Crear Oferta**
```bash
curl -X POST http://localhost:3000/api/ofertas \
  -H "Content-Type: application/json" \
  -d '{
    "materiaPrincipal": "Cálculo Avanzado",
    "temasEspecificos": ["Ecuaciones Diferenciales"],
    "descripcion": "Clases especializadas con ejemplos prácticos y resolución de problemas complejos.",
    "precioPorHora": 25,
    "duracionSesion": "1 hora"
  }'
```

**Respuesta (201 Created):**
```json
{
  "id": "uuid-456",
  "materiaPrincipal": "Cálculo Avanzado",
  "descripcion": "Clases especializadas...",
  "precioPorHora": 25,
  "duracionSesion": "1 hora",
  "temas": [
    {
      "id": "uuid-tema",
      "nombre": "Ecuaciones Diferenciales"
    }
  ],
  "tutorId": "tutor-test",
  "createdAt": "2026-01-07T10:30:00.000Z",
  "updatedAt": "2026-01-07T10:30:00.000Z"
}
```

## 🔍 Validaciones

### Registro (HU01)
- ✅ Nombre completo: requerido, texto
- ✅ Email: requerido, formato válido, único
- ✅ Contraseña: requerido, mínimo 8 caracteres

### Login (HU02)
- ✅ Email: requerido, formato válido
- ✅ Contraseña: requerido, mínimo 6 caracteres
- ✅ Demo role: debe ser "estudiante" o "tutor"

### Oferta (HU03)
- ✅ Materia principal: requerida, texto
- ✅ Descripción: requerida, mínimo 20, máximo 500 caracteres
- ✅ Precio por hora: requerido, número positivo
- ✅ Duración sesión: requerida, texto
- ✅ Temas: opcional, array único de textos

## 🛠️ Comandos Útiles

```bash
# Desarrollo
npm run start:dev          # Inicia con hot reload
npm test                   # Tests unitarios
npm run test:watch        # Tests en modo watch
npm run test:cov          # Tests con cobertura
npm run lint              # ESLint
npm run format            # Prettier

# Producción
npm run build             # Compila TypeScript
npm run start:prod        # Inicia app compilada

# Docker
docker compose up -d      # Inicia servicios
docker compose down       # Detiene servicios
docker compose logs -f    # Ve logs en tiempo real

# Git
git add .
git commit -m "feat: mensaje del cambio"
git push
```

## 🔐 Notas de Seguridad

⚠️ **IMPORTANTE para desarrollo local:**
- El `.env` actual contiene credenciales de desarrollo
- **Nunca** commites credenciales reales en el repositorio
- Usa un `.env.local` o archivo secreto en producción
- Todas las contraseñas de demo son públicas y deben cambiar antes de producción

## 📝 Tecnologías Usadas

- **NestJS** 11 — Framework Node.js robusto
- **TypeScript** 5 — Tipado fuerte
- **PostgreSQL** 14 — Base de datos relacional
- **Azurite** — Simulador Azure Storage
- **JWT** (@nestjs/jwt) — Autenticación sin estado
- **Swagger/OpenAPI** — Documentación interactiva
- **Jest** — Testing framework
- **Class Validator** — Validación de DTOs
- **TypeORM** — ORM (próxima integración)

## 🤝 Contribuir

1. Crea una rama: `git checkout -b feature/tu-feature`
2. Sigue TDD: Tests → Código → Refactor
3. Corre tests: `npm test`
4. Haz commit: `git commit -m "feat: descripción"`
5. Sube PR

## 📞 Soporte

Para problemas:
1. Verifica que Docker Compose esté ejecutándose: `docker compose ps`
2. Revisa los logs: `docker compose logs -f` o `npm run start:dev`
3. Asegúrate que `.env` está configurado correctamente
4. Limpia dependencias: `rm -rf node_modules && npm install`

## 📄 Licencia

MIT

---

**Última actualización:** Enero 7, 2026  
**Versión:** 1.0.0

$ yarn run test

# e2e tests
$ yarn run test:e2e

# test coverage
$ yarn run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ yarn install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
