# Apple Music Analytics - MongoDB PoC

Prueba de Concepto (PoC) para un sistema de analytics en tiempo real de Apple Music usando MongoDB.

## Requisitos Previos

- **Docker Desktop** instalado y corriendo
- **Node.js** v18 o superior
- **Git** para control de versiones

## Instalación Rápida

### 1. Clonar el repositorio



### 2. Instalar dependencias

\`\`\`bash
npm install
\`\`\`

### 3. Levantar MongoDB con Docker

\`\`\`bash
docker-compose up -d
\`\`\`

Verificar que MongoDB está corriendo:
\`\`\`bash
docker ps
\`\`\`

### 4. Crear las colecciones e índices

\`\`\`bash
npm run db:setup
\`\`\`

Este comando ejecuta:
- Creación de colecciones (users, artists, songs, streams)
- Creación de índices para optimizar las consultas
- Generación de 50+ usuarios, 100+ canciones, 2000+ reproducciones

## Ejecutar Consultas de Analytics

### Todas las consultas a la vez:

\`\`\`bash
npm run db:queries
\`\`\`

### Consultas individuales:

\`\`\`bash
# 1. Reporte de Regalías por Artista
node queries/01-artist-royalties.js

# 2. Top 10 Canciones en Guatemala
node queries/02-top-regional-songs.js

# 3. Usuarios Premium Inactivos (Zombis)
node queries/03-zombie-users.js

# 4. Demografía de Usuarios por Género
node queries/04-genre-demographics.js

# 5. Top 5 Heavy Users de Bad Bunny
node queries/05-heavy-users.js
\`\`\`

## Ver el Dashboard

\`\`\`bash
npm run dev
\`\`\`

Abrir en el navegador: **http://localhost:3000**

## Estructura del Proyecto

\`\`\`
├── app/                      # Next.js app (Dashboard)
│   ├── page.tsx             # Página principal con tabs
│   └── layout.tsx           # Layout con metadata
├── components/              # Componentes del dashboard
│   ├── royalties-report.tsx
│   ├── top-songs-regional.tsx
│   ├── zombie-users.tsx
│   ├── genre-demographics.tsx
│   └── heavy-users.tsx
├── scripts/                 # Scripts de setup
│   ├── 01-create-collections.js
│   └── 02-seed-data.js
├── queries/                 # Consultas MongoDB
│   ├── 01-artist-royalties.js
│   ├── 02-top-regional-songs.js
│   ├── 03-zombie-users.js
│   ├── 04-genre-demographics.js
│   ├── 05-heavy-users.js
│   └── run-all-queries.js
├── api/                     # Documentación de API
│   ├── API-DOCUMENTATION.md
│   └── examples/            # Ejemplos de respuestas JSON
├── docker-compose.yml       # Configuración Docker
└── package.json
\`\`\`

## Esquema de MongoDB

### Colección: users
\`\`\`javascript
{
  _id: ObjectId,
  email: String,
  name: String,
  age: Number,
  country: String,
  subscriptionType: "Premium" | "Free",
  createdAt: Date,
  lastActiveAt: Date
}
\`\`\`

### Colección: artists
\`\`\`javascript
{
  _id: ObjectId,
  name: String,
  genre: String,
  country: String,
  verified: Boolean,
  monthlyListeners: Number
}
\`\`\`

### Colección: songs
\`\`\`javascript
{
  _id: ObjectId,
  title: String,
  artistId: String,
  artistName: String,
  genre: String,
  durationSeconds: Number,
  releaseDate: Date,
  album: String
}
\`\`\`

### Colección: streams
\`\`\`javascript
{
  _id: ObjectId,
  userId: String,
  songId: String,
  artistId: String,
  playedAt: Date,
  durationPlayed: Number,
  completionRate: Number,
  country: String
}
\`\`\`

## Las 5 Consultas de Analytics

### 1. Artist Royalties Report
Calcula el tiempo total reproducido por artista en el último mes.

**Aggregation Pipeline:**
- Filtra streams de los últimos 30 días
- Agrupa por artistId
- Suma durationPlayed
- Hace lookup con la colección artists
- Ordena por total de segundos reproducidos

### 2. Top 10 Regional Songs
Top 10 canciones más escuchadas en Guatemala en los últimos 7 días.

**Aggregation Pipeline:**
- Filtra por country="Guatemala" y últimos 7 días
- Agrupa por songId y cuenta reproducciones
- Hace lookup con songs
- Ordena por número de plays
- Limita a 10 resultados

### 3. Zombie Users (Churn Risk)
Usuarios Premium que no han escuchado nada en 30 días.

**Aggregation Pipeline:**
- Filtra usuarios Premium con lastActiveAt > 30 días
- Hace lookup con streams
- Filtra usuarios sin streams recientes
- Calcula días de inactividad

### 4. Genre Demographics
Distribución de edades de usuarios que escuchan Reggaeton.

**Aggregation Pipeline:**
- Hace lookup entre streams y songs
- Filtra por género Reggaeton
- Agrupa por userId y obtiene datos del usuario
- Calcula estadísticas por rango de edad

### 5. Heavy Users (Superfans)
Top 5 usuarios que más canciones distintas han escuchado de Bad Bunny.

**Aggregation Pipeline:**
- Filtra streams de Bad Bunny
- Agrupa por userId y cuenta canciones únicas
- Hace lookup con users
- Ordena por cantidad de canciones únicas
- Limita a 5 resultados

## API Endpoints

Ver documentación completa en: `api/API-DOCUMENTATION.md`

Los 5 endpoints principales:
- `GET /api/analytics/royalties`
- `GET /api/charts/regional`
- `GET /api/users/churn-risk`
- `GET /api/analytics/demographics`
- `GET /api/artists/:artistId/superfans`

## Comandos Docker Útiles

\`\`\`bash
# Ver logs de MongoDB
docker-compose logs -f mongodb

# Detener MongoDB
docker-compose down

# Reiniciar y eliminar datos
docker-compose down -v

# Acceder a MongoDB shell
docker exec -it mongodb mongosh -u admin -p password123
\`\`\`

## Interfaz Web de MongoDB

Mongo Express está disponible en: **http://localhost:8081**

Credenciales:
- Usuario: `admin`
- Contraseña: `pass`


