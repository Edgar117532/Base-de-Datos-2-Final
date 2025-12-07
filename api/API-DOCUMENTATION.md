# Apple Music Analytics API Documentation

Esta documentación describe los 5 endpoints RESTful de la API de Analytics de Apple Music. Cada endpoint corresponde a una de las consultas de agregación de MongoDB.

---

## Base URL

\`\`\`
https://api.applemusic.com/v1/analytics
\`\`\`

## Autenticación

Todos los endpoints requieren un token JWT en el header:

\`\`\`
Authorization: Bearer {token}
\`\`\`

---

## 1. Artist Royalties Report

Obtiene el reporte de regalías por artista basado en el tiempo total de reproducción.

### Endpoint
\`\`\`
GET /api/analytics/royalties
\`\`\`

### Query Parameters

| Parámetro | Tipo | Requerido | Default | Descripción |
|-----------|------|-----------|---------|-------------|
| `period` | string | No | `30` | Período en días (7, 30, 90) |
| `limit` | integer | No | `10` | Número máximo de artistas a retornar |
| `sortBy` | string | No | `seconds` | Campo de ordenamiento (seconds, revenue, streams) |

### Ejemplo Request

\`\`\`bash
GET /api/analytics/royalties?period=30&limit=5
\`\`\`

### Response (200 OK)

\`\`\`json
{
  "success": true,
  "data": {
    "period": "30 days",
    "totalArtists": 5,
    "totalRoyalties": 15974.65,
    "generatedAt": "2024-12-07T10:30:00Z",
    "artists": [
      {
        "artistId": "507f1f77bcf86cd799439011",
        "artistName": "Bad Bunny",
        "genre": "Reggaeton",
        "totalSeconds": 2847600,
        "totalHours": 790.44,
        "totalStreams": 8543,
        "estimatedRevenue": 4271.40,
        "revenuePercentage": 26.7
      },
      {
        "artistId": "507f1f77bcf86cd799439012",
        "artistName": "Taylor Swift",
        "genre": "Pop",
        "totalSeconds": 2156400,
        "totalHours": 598.99,
        "totalStreams": 6234,
        "estimatedRevenue": 3234.60,
        "revenuePercentage": 20.2
      }
    ]
  },
  "meta": {
    "page": 1,
    "perPage": 5,
    "totalPages": 1
  }
}
\`\`\`

### Error Responses

\`\`\`json
// 400 Bad Request - Invalid period
{
  "success": false,
  "error": {
    "code": "INVALID_PERIOD",
    "message": "Period must be 7, 30, or 90 days"
  }
}

// 401 Unauthorized
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid or expired token"
  }
}
\`\`\`

---

## 2. Top Regional Songs

Obtiene el ranking de las canciones más reproducidas en una región específica.

### Endpoint
\`\`\`
GET /api/analytics/charts/regional
\`\`\`

### Query Parameters

| Parámetro | Tipo | Requerido | Default | Descripción |
|-----------|------|-----------|---------|-------------|
| `country` | string | Sí | - | Código ISO del país (GT, US, MX, etc.) |
| `period` | integer | No | `7` | Período en días |
| `limit` | integer | No | `10` | Número de canciones (máx: 50) |

### Ejemplo Request

\`\`\`bash
GET /api/analytics/charts/regional?country=GT&period=7&limit=10
\`\`\`

### Response (200 OK)

\`\`\`json
{
  "success": true,
  "data": {
    "country": "Guatemala",
    "countryCode": "GT",
    "period": "7 days",
    "chartDate": "2024-12-07",
    "songs": [
      {
        "rank": 1,
        "previousRank": 2,
        "trend": "up",
        "weeksOnChart": 4,
        "song": {
          "songId": "507f191e810c19729de860ea",
          "title": "WHERE SHE GOES",
          "duration": 198
        },
        "artist": {
          "artistId": "507f1f77bcf86cd799439011",
          "name": "Bad Bunny",
          "genre": "Reggaeton"
        },
        "metrics": {
          "totalPlays": 15420,
          "uniqueListeners": 8234,
          "avgCompletionRate": 0.87,
          "playlistAdds": 1234,
          "shares": 456
        }
      },
      {
        "rank": 2,
        "previousRank": 1,
        "trend": "down",
        "weeksOnChart": 8,
        "song": {
          "songId": "507f191e810c19729de860eb",
          "title": "Cruel Summer",
          "duration": 178
        },
        "artist": {
          "artistId": "507f1f77bcf86cd799439012",
          "name": "Taylor Swift",
          "genre": "Pop"
        },
        "metrics": {
          "totalPlays": 13280,
          "uniqueListeners": 7892,
          "avgCompletionRate": 0.92,
          "playlistAdds": 2134,
          "shares": 678
        }
      }
    ]
  },
  "meta": {
    "totalSongs": 10,
    "lastUpdated": "2024-12-07T06:00:00Z"
  }
}
\`\`\`

### Error Responses

\`\`\`json
// 400 Bad Request - Missing country
{
  "success": false,
  "error": {
    "code": "MISSING_COUNTRY",
    "message": "Country parameter is required"
  }
}

// 404 Not Found - Country not supported
{
  "success": false,
  "error": {
    "code": "COUNTRY_NOT_SUPPORTED",
    "message": "Charts not available for specified country"
  }
}
\`\`\`

---

## 3. Zombie Users Report

Identifica usuarios Premium inactivos con alto riesgo de cancelación.

### Endpoint
\`\`\`
GET /api/analytics/users/churn-risk
\`\`\`

### Query Parameters

| Parámetro | Tipo | Requerido | Default | Descripción |
|-----------|------|-----------|---------|-------------|
| `inactiveDays` | integer | No | `30` | Días de inactividad mínimos |
| `subscriptionType` | string | No | `Premium` | Tipo de suscripción (Premium, Free, All) |
| `riskLevel` | string | No | `all` | Nivel de riesgo (high, medium, all) |
| `limit` | integer | No | `50` | Número máximo de usuarios |

### Ejemplo Request

\`\`\`bash
GET /api/analytics/users/churn-risk?inactiveDays=30&subscriptionType=Premium
\`\`\`

### Response (200 OK)

\`\`\`json
{
  "success": true,
  "data": {
    "summary": {
      "totalZombieUsers": 6,
      "totalPremiumUsers": 50,
      "churnRiskPercentage": 12.0,
      "avgDaysInactive": 37.5,
      "highRiskCount": 3,
      "estimatedRevenueLoss": 71.94
    },
    "users": [
      {
        "userId": "507f1f77bcf86cd799439020",
        "name": "Carlos Mendez",
        "email": "carlos.mendez@email.com",
        "subscription": {
          "type": "Premium",
          "monthlyFee": 11.99,
          "startDate": "2023-06-15",
          "nextBillingDate": "2024-12-15"
        },
        "activity": {
          "lastActiveAt": "2024-10-30T15:23:45Z",
          "daysInactive": 38,
          "lastSongPlayed": "MONACO",
          "lastArtist": "Bad Bunny"
        },
        "churnScore": {
          "score": 85,
          "level": "high",
          "factors": [
            "Long inactivity period",
            "No engagement with recommendations",
            "Declined playlist invites"
          ]
        }
      }
    ]
  },
  "recommendations": [
    {
      "action": "send_reengagement_email",
      "priority": "high",
      "userCount": 3
    },
    {
      "action": "offer_discount",
      "priority": "medium",
      "userCount": 3
    }
  ]
}
\`\`\`

---

## 4. Genre Demographics

Analiza la distribución demográfica de oyentes por género musical.

### Endpoint
\`\`\`
GET /api/analytics/demographics/genre
\`\`\`

### Query Parameters

| Parámetro | Tipo | Requerido | Default | Descripción |
|-----------|------|-----------|---------|-------------|
| `genre` | string | Sí | - | Género musical (Reggaeton, Pop, Hip Hop, etc.) |
| `country` | string | No | `all` | Filtrar por país |
| `includeDetails` | boolean | No | `false` | Incluir lista de usuarios |

### Ejemplo Request

\`\`\`bash
GET /api/analytics/demographics/genre?genre=Reggaeton
\`\`\`

### Response (200 OK)

\`\`\`json
{
  "success": true,
  "data": {
    "genre": "Reggaeton",
    "totalListeners": 9180,
    "analysisDate": "2024-12-07T10:30:00Z",
    "ageDistribution": [
      {
        "ageGroup": "18-24",
        "count": 3850,
        "percentage": 42.0,
        "avgStreamsPerUser": 45.3,
        "avgListeningTimeHours": 12.7,
        "preferredArtists": ["Bad Bunny", "Karol G", "Daddy Yankee"]
      },
      {
        "ageGroup": "25-34",
        "count": 2940,
        "percentage": 32.0,
        "avgStreamsPerUser": 38.6,
        "avgListeningTimeHours": 10.2,
        "preferredArtists": ["Bad Bunny", "J Balvin", "Ozuna"]
      },
      {
        "ageGroup": "35-44",
        "count": 1470,
        "percentage": 16.0,
        "avgStreamsPerUser": 28.4,
        "avgListeningTimeHours": 8.5,
        "preferredArtists": ["Daddy Yankee", "Don Omar", "Wisin & Yandel"]
      },
      {
        "ageGroup": "45-54",
        "count": 735,
        "percentage": 8.0,
        "avgStreamsPerUser": 18.2,
        "avgListeningTimeHours": 5.3,
        "preferredArtists": ["Daddy Yankee", "Don Omar", "Tego Calderón"]
      },
      {
        "ageGroup": "55+",
        "count": 185,
        "percentage": 2.0,
        "avgStreamsPerUser": 12.1,
        "avgListeningTimeHours": 3.8,
        "preferredArtists": ["Daddy Yankee", "Wisin & Yandel"]
      }
    ],
    "insights": {
      "medianAge": 26,
      "primaryAudience": "18-24",
      "mostEngagedGroup": "18-24",
      "genderSplit": {
        "male": 48,
        "female": 51,
        "other": 1
      },
      "peakListeningHours": [18, 19, 20, 21, 22]
    }
  }
}
\`\`\`

---

## 5. Heavy Users (Super Fans)

Identifica los usuarios más comprometidos con un artista específico.

### Endpoint
\`\`\`
GET /api/analytics/users/superfans
\`\`\`

### Query Parameters

| Parámetro | Tipo | Requerido | Default | Descripción |
|-----------|------|-----------|---------|-------------|
| `artistId` | string | Sí | - | ID del artista |
| `artistName` | string | No | - | Nombre del artista (alternativa a artistId) |
| `limit` | integer | No | `5` | Número de superfans a retornar |
| `period` | integer | No | `90` | Período de análisis en días |

### Ejemplo Request

\`\`\`bash
GET /api/analytics/users/superfans?artistName=Bad%20Bunny&limit=5
\`\`\`

### Response (200 OK)

\`\`\`json
{
  "success": true,
  "data": {
    "artist": {
      "artistId": "507f1f77bcf86cd799439011",
      "name": "Bad Bunny",
      "genre": "Reggaeton",
      "totalFans": 28456
    },
    "period": "90 days",
    "superfans": [
      {
        "rank": 1,
        "user": {
          "userId": "507f1f77bcf86cd799439030",
          "name": "Roberto Gómez",
          "email": "roberto.g@email.com",
          "age": 23,
          "country": "Guatemala",
          "subscriptionType": "Premium",
          "memberSince": "2022-03-15"
        },
        "engagement": {
          "uniqueSongsPlayed": 87,
          "totalStreams": 342,
          "totalHoursListened": 94.5,
          "avgPlaysPerSong": 3.9,
          "completionRate": 0.94,
          "repeatListenRate": 0.76
        },
        "behavior": {
          "favoriteAlbum": "Un Verano Sin Ti",
          "topSongs": [
            "WHERE SHE GOES",
            "MONACO",
            "PERRO NEGRO"
          ],
          "playlistsCreated": 3,
          "sharesCount": 28,
          "concertTicketsPurchased": 2
        },
        "loyaltyScore": 98,
        "superfanBadges": [
          "Early Adopter",
          "Complete Discography",
          "Concert Goer",
          "Top 1% Listener"
        ]
      },
      {
        "rank": 2,
        "user": {
          "userId": "507f1f77bcf86cd799439031",
          "name": "Isabella Cruz",
          "email": "isabella.c@email.com",
          "age": 27,
          "country": "Guatemala",
          "subscriptionType": "Premium",
          "memberSince": "2021-08-22"
        },
        "engagement": {
          "uniqueSongsPlayed": 76,
          "totalStreams": 298,
          "totalHoursListened": 82.3,
          "avgPlaysPerSong": 3.9,
          "completionRate": 0.91,
          "repeatListenRate": 0.72
        },
        "behavior": {
          "favoriteAlbum": "Un Verano Sin Ti",
          "topSongs": [
            "TITÍ ME PREGUNTÓ",
            "MOSCOW MULE",
            "CALLAITA"
          ],
          "playlistsCreated": 5,
          "sharesCount": 42,
          "concertTicketsPurchased": 1
        },
        "loyaltyScore": 95,
        "superfanBadges": [
          "Playlist Curator",
          "Social Sharer",
          "Top 5% Listener"
        ]
      }
    ],
    "insights": {
      "avgUniqueSongs": 68.4,
      "avgStreamsPerUser": 281.2,
      "avgHoursListened": 77.8,
      "totalRevenue": 1247.85,
      "engagement": "exceptional"
    }
  }
}
\`\`\`

---

## Response Codes

| Código | Descripción |
|--------|-------------|
| 200 | Success - Request completado exitosamente |
| 400 | Bad Request - Parámetros inválidos o faltantes |
| 401 | Unauthorized - Token inválido o expirado |
| 403 | Forbidden - Sin permisos para acceder al recurso |
| 404 | Not Found - Recurso no encontrado |
| 429 | Too Many Requests - Rate limit excedido |
| 500 | Internal Server Error - Error del servidor |
| 503 | Service Unavailable - Servicio temporalmente no disponible |

## Rate Limiting

- Límite: 100 requests por minuto por token
- Header de respuesta: \`X-RateLimit-Remaining\`
- Cuando se excede: Status 429 con tiempo de espera en header \`Retry-After\`

## Versionamiento

La API usa versionamiento en la URL:
- Versión actual: \`v1\`
- Formato: \`/api/v{version}/analytics/{endpoint}\`

## Notas Adicionales

1. Todas las fechas están en formato ISO 8601 (UTC)
2. Los campos monetarios están en USD
3. Los porcentajes están expresados como decimales (0-100)
4. Los IDs son ObjectId de MongoDB en formato string
5. Paginación disponible en todos los endpoints que retornan listas
\`\`\`

---

## Capturas Carbon

Las capturas de código para el video se encuentran en el directorio `/api/carbon-screenshots/` con ejemplos visuales de cada respuesta JSON.
