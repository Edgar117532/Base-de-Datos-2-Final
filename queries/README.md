# MongoDB Aggregation Queries - Apple Music Analytics

Este directorio contiene las 5 consultas de aggregation requeridas para el proyecto de consultoría de Apple Music.

## Prerequisitos

1. MongoDB debe estar corriendo (via Docker o local)
2. Las colecciones deben estar creadas y pobladas con datos (ejecutar scripts de seeding)
3. Variable de entorno `MONGODB_URI` configurada (opcional, default: `mongodb://localhost:27017`)

## Consultas Disponibles

### 1. Artist Royalties Report (`01-artist-royalties.js`)
**Objetivo**: Calcular el tiempo total de reproducción por artista en los últimos 30 días.

**Pipeline**:
- Filtrar streams de los últimos 30 días
- Agrupar por artistId y sumar durationPlayed
- Hacer lookup a la colección de artists
- Calcular revenue estimado ($0.0015 por segundo)
- Ordenar por totalSeconds descendente

**Ejecución**:
\`\`\`bash
node queries/01-artist-royalties.js
\`\`\`

**Output**: Lista de artistas con segundos totales, horas, streams y revenue estimado.

---

### 2. Top 10 Regional Songs (`02-top-regional-songs.js`)
**Objetivo**: Encontrar las 10 canciones más escuchadas en Guatemala en los últimos 7 días.

**Pipeline**:
- Filtrar streams de Guatemala de los últimos 7 días
- Agrupar por songId y contar plays
- Calcular usuarios únicos con $addToSet
- Hacer lookup a la colección de songs
- Ordenar por totalPlays descendente
- Limitar a 10 resultados

**Ejecución**:
\`\`\`bash
node queries/02-top-regional-songs.js
\`\`\`

**Output**: Top 10 canciones con título, artista, plays totales y listeners únicos.

---

### 3. Zombie Premium Users (`03-zombie-users.js`)
**Objetivo**: Identificar usuarios Premium que no han reproducido nada en 30 días.

**Pipeline**:
- Filtrar usuarios Premium con lastActiveAt < 30 días
- Calcular días de inactividad usando $subtract y $divide
- Proyectar campos relevantes
- Ordenar por daysInactive descendente

**Ejecución**:
\`\`\`bash
node queries/03-zombie-users.js
\`\`\`

**Output**: Lista de usuarios zombie con detalles de inactividad y análisis de churn risk.

---

### 4. Genre Demographics (`04-genre-demographics.js`)
**Objetivo**: Analizar la distribución de edades de usuarios que escuchan Reggaeton.

**Pipeline**:
- Hacer lookup a songs para filtrar género Reggaeton
- Agrupar usuarios únicos que escucharon Reggaeton
- Hacer lookup a users para obtener edad
- Usar $bucket para categorizar en grupos de edad (18-24, 25-34, etc.)
- Calcular conteos y promedios por grupo

**Ejecución**:
\`\`\`bash
node queries/04-genre-demographics.js
\`\`\`

**Output**: Distribución demográfica con porcentajes, edad mediana y grupo más activo.

---

### 5. Heavy Users (`05-heavy-users.js`)
**Objetivo**: Encontrar los 5 usuarios que han escuchado más canciones únicas de Bad Bunny.

**Pipeline**:
- Buscar artistId de Bad Bunny
- Filtrar streams de Bad Bunny
- Agrupar por userId y colectar canciones únicas con $addToSet
- Contar canciones únicas con $size
- Hacer lookup a users
- Ordenar por uniqueSongCount descendente
- Limitar a 5 resultados

**Ejecución**:
\`\`\`bash
node queries/05-heavy-users.js
\`\`\`

**Output**: Top 5 usuarios con canciones únicas, streams totales y horas escuchadas.

---

## Ejecutar Todas las Consultas

Para ejecutar las 5 consultas en secuencia:

\`\`\`bash
node queries/run-all-queries.js
\`\`\`

## Estructura de Datos

Las consultas asumen las siguientes colecciones:

- **users**: `{ _id, email, name, age, country, subscriptionType, lastActiveAt }`
- **artists**: `{ _id, name, genre, country, verified, monthlyListeners }`
- **songs**: `{ _id, title, artistId, artistName, genre, durationSeconds }`
- **streams**: `{ _id, userId, songId, artistId, playedAt, durationPlayed, country }`

## Notas Técnicas

- Todas las consultas usan MongoDB Aggregation Framework
- Los ObjectId strings se convierten usando `$toObjectId` en lookups
- Las fechas se calculan dinámicamente basadas en la fecha actual
- Los resultados incluyen métricas calculadas y análisis estadístico
- Logs prefijados con `[v0]` para fácil identificación en output
