# 🚀 Guía Rápida - Politutorias API

Sigue estos pasos para levantar la aplicación en 5 minutos.

## 1️⃣ Clonar y Preparar

```bash
git clone https://github.com/tu-usuario/politutorias.git
cd politutorias
cp .env.template .env
npm install
```

## 2️⃣ Levantar Docker (PostgreSQL + Azurite)

```bash
docker compose up -d
docker compose ps  # Verifica que está corriendo
```

**Esperado:**
```
NAME                STATUS
politutorias_db     Up
azurite_simulator   Up
```

## 3️⃣ Iniciar la Aplicación

```bash
npm run start:dev
```

**Esperado:**
```
🚀 Application is running on: http://localhost:3000
📚 API Documentation available at: http://localhost:3000/api/docs
```

## 4️⃣ Ver Swagger (OpenAPI)

Abre tu navegador en:
```
http://localhost:3000/api/docs
```

Verás todos los endpoints agrupados por categoría:
- 🔐 **auth** — Registro, Login, Demo Login
- 📚 **ofertas** — Crear Oferta

## 5️⃣ Probar Endpoints

### Registrar Usuario
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "nombreCompleto": "Juan Pérez",
    "correoElectronico": "juan@test.com",
    "contrasena": "Password123456"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "juan@test.com",
    "password": "Password123456"
  }'
```

### Demo Login
```bash
curl -X POST http://localhost:3000/api/auth/demo-login \
  -H "Content-Type: application/json" \
  -d '{ "role": "estudiante" }'
```

### Crear Oferta
```bash
curl -X POST http://localhost:3000/api/ofertas \
  -H "Content-Type: application/json" \
  -d '{
    "materiaPrincipal": "Cálculo Avanzado",
    "temasEspecificos": ["Ecuaciones Diferenciales"],
    "descripcion": "Clases especializadas con ejemplos prácticos",
    "precioPorHora": 25,
    "duracionSesion": "1 hora"
  }'
```

## 🧪 Ejecutar Tests

```bash
npm test        # Tests unitarios
npm run test:watch  # Modo watch
npm run test:cov    # Con cobertura
```

## 🛑 Detener Todo

```bash
# Detener app (Ctrl+C en terminal)
docker compose down
```

## ⚠️ Problemas Comunes

| Problema | Solución |
|----------|----------|
| Puerto 3000 ocupado | Cambia `PORT` en `.env` |
| Docker no corre | Inicia Docker Desktop |
| Base de datos no conecta | Verifica `docker compose logs` |
| Error TypeScript | `rm -rf node_modules && npm install` |

## 📚 Links Útiles

- 🌐 **API Local:** http://localhost:3000
- 📖 **Swagger Docs:** http://localhost:3000/api/docs
- 🗄️ **PostgreSQL:** localhost:5432 (user: postgres, password: MySecretPassword2)
- 📦 **Azurite Blob:** http://127.0.0.1:10000

## 🎯 Próximos Pasos

1. Lee el README.md para detalles completos
2. Revisa la estructura en `src/`
3. Modifica los endpoints según necesites
4. Escribe tests antes de código (TDD)
5. Haz commit: `git add . && git commit -m "feat: tu cambio"`

---

¡Listo! 🎉 Ya tienes la API corriendo con documentación interactiva.
