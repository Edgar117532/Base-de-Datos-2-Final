// Script to seed Apple Music database with sample data

import { MongoClient, ObjectId } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://admin:password123@localhost:27017?authSource=admin"
const DB_NAME = "apple_music_analytics"

// Helper function to generate random date within last N days
function randomDateInLastDays(days) {
  const now = new Date()
  const past = new Date(now.getTime() - days * 24 * 60 * 60 * 1000)
  return new Date(past.getTime() + Math.random() * (now.getTime() - past.getTime()))
}

// Helper function to get random item from array
function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)]
}

async function seedDatabase() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("[v0] Connected to MongoDB")

    const db = client.db(DB_NAME)

    // Clear existing data
    console.log("[v0] Clearing existing data...")
    await db.collection("users").deleteMany({})
    await db.collection("artists").deleteMany({})
    await db.collection("songs").deleteMany({})
    await db.collection("streams").deleteMany({})

    // Seed Artists (at least 5 different artists)
    console.log("[v0] Seeding artists...")
    const artists = [
      {
        _id: new ObjectId(),
        name: "Bad Bunny",
        genre: "Reggaeton",
        country: "Puerto Rico",
        verified: true,
        monthlyListeners: 72500000,
      },
      {
        _id: new ObjectId(),
        name: "Taylor Swift",
        genre: "Pop",
        country: "United States",
        verified: true,
        monthlyListeners: 84200000,
      },
      {
        _id: new ObjectId(),
        name: "Drake",
        genre: "Hip Hop",
        country: "Canada",
        verified: true,
        monthlyListeners: 68900000,
      },
      {
        _id: new ObjectId(),
        name: "The Weeknd",
        genre: "R&B",
        country: "Canada",
        verified: true,
        monthlyListeners: 62400000,
      },
      {
        _id: new ObjectId(),
        name: "Ed Sheeran",
        genre: "Pop",
        country: "United Kingdom",
        verified: true,
        monthlyListeners: 58700000,
      },
      {
        _id: new ObjectId(),
        name: "Doja Cat",
        genre: "Pop",
        country: "United States",
        verified: true,
        monthlyListeners: 45300000,
      },
      {
        _id: new ObjectId(),
        name: "SZA",
        genre: "R&B",
        country: "United States",
        verified: true,
        monthlyListeners: 41200000,
      },
    ]

    await db.collection("artists").insertMany(artists)
    console.log(`[v0] Inserted ${artists.length} artists`)

    // Seed Songs (at least 100 songs)
    console.log("[v0] Seeding songs...")
    const songs = []

    const badBunnySongs = [
      "WHERE SHE GOES",
      "MONACO",
      "PERRO NEGRO",
      "THUNDER Y LIGHTNING",
      "FINA",
      "NUEVAYOL",
      "OTRO ATARDECER",
      "LA JUMPA",
      "VUELVETELOCA",
      "HYSTERIA",
      "WORLD HOTTEST TOUR",
      "NADIE SABE",
      "NI BIEN NI MAL",
      "DÁKITI",
      "YONAGUNI",
      "TE DESEO LO MEJOR",
      "TITÍ ME PREGUNTÓ",
      "MOSCOW MULE",
      "CALLAITA",
      "MIA",
    ]

    const taylorSongs = [
      "Cruel Summer",
      "Anti-Hero",
      "Blank Space",
      "Shake It Off",
      "Love Story",
      "You Belong With Me",
      "Wildest Dreams",
      "Style",
      "Bad Blood",
      "Look What You Made Me Do",
      "Delicate",
      "Cardigan",
      "Willow",
      "Is It Over Now?",
      "Karma",
    ]

    const drakeSongs = [
      "One Dance",
      "Gods Plan",
      "In My Feelings",
      "Hotline Bling",
      "Nice For What",
      "Passionfruit",
      "Hold On Were Going Home",
      "Started From The Bottom",
      "Energy",
      "Nonstop",
    ]

    const weekndSongs = [
      "Blinding Lights",
      "Starboy",
      "The Hills",
      "Cant Feel My Face",
      "Save Your Tears",
      "After Hours",
      "Die For You",
      "I Feel It Coming",
      "Earned It",
      "Call Out My Name",
    ]

    const edSheeranSongs = [
      "Shape of You",
      "Perfect",
      "Thinking Out Loud",
      "Photograph",
      "Castle on the Hill",
      "Shivers",
      "Bad Habits",
      "Eyes Closed",
      "Beautiful People",
      "Galway Girl",
    ]

    const dojaCatSongs = [
      "Paint The Town Red",
      "Woman",
      "Kiss Me More",
      "Say So",
      "Need To Know",
      "Get Into It (Yuh)",
      "Streets",
      "Agora Hills",
      "Attention",
      "You Right",
    ]

    const szaSongs = [
      "Snooze",
      "Kill Bill",
      "All The Stars",
      "The Weekend",
      "Good Days",
      "I Hate U",
      "Broken Clocks",
      "Love Galore",
      "Drew Barrymore",
      "Shirt",
    ]

    // Add Bad Bunny songs
    badBunnySongs.forEach((title) => {
      songs.push({
        _id: new ObjectId(),
        title,
        artistId: artists[0]._id.toString(),
        artistName: artists[0].name,
        genre: artists[0].genre,
        durationSeconds: 180 + Math.floor(Math.random() * 120),
        releaseDate: randomDateInLastDays(730),
        album: "Un Verano Sin Ti",
      })
    })

    // Add Taylor Swift songs
    taylorSongs.forEach((title) => {
      songs.push({
        _id: new ObjectId(),
        title,
        artistId: artists[1]._id.toString(),
        artistName: artists[1].name,
        genre: artists[1].genre,
        durationSeconds: 200 + Math.floor(Math.random() * 100),
        releaseDate: randomDateInLastDays(730),
        album: "Midnights",
      })
    })

    // Add other artists songs
    drakeSongs.forEach((title) => {
      songs.push({
        _id: new ObjectId(),
        title,
        artistId: artists[2]._id.toString(),
        artistName: artists[2].name,
        genre: artists[2].genre,
        durationSeconds: 190 + Math.floor(Math.random() * 110),
        releaseDate: randomDateInLastDays(730),
        album: "Certified Lover Boy",
      })
    })

    weekndSongs.forEach((title) => {
      songs.push({
        _id: new ObjectId(),
        title,
        artistId: artists[3]._id.toString(),
        artistName: artists[3].name,
        genre: artists[3].genre,
        durationSeconds: 210 + Math.floor(Math.random() * 90),
        releaseDate: randomDateInLastDays(730),
        album: "After Hours",
      })
    })

    edSheeranSongs.forEach((title) => {
      songs.push({
        _id: new ObjectId(),
        title,
        artistId: artists[4]._id.toString(),
        artistName: artists[4].name,
        genre: artists[4].genre,
        durationSeconds: 220 + Math.floor(Math.random() * 80),
        releaseDate: randomDateInLastDays(730),
        album: "Subtract",
      })
    })

    dojaCatSongs.forEach((title) => {
      songs.push({
        _id: new ObjectId(),
        title,
        artistId: artists[5]._id.toString(),
        artistName: artists[5].name,
        genre: artists[5].genre,
        durationSeconds: 170 + Math.floor(Math.random() * 130),
        releaseDate: randomDateInLastDays(730),
        album: "Scarlet",
      })
    })

    szaSongs.forEach((title) => {
      songs.push({
        _id: new ObjectId(),
        title,
        artistId: artists[6]._id.toString(),
        artistName: artists[6].name,
        genre: artists[6].genre,
        durationSeconds: 195 + Math.floor(Math.random() * 105),
        releaseDate: randomDateInLastDays(730),
        album: "SOS",
      })
    })

    await db.collection("songs").insertMany(songs)
    console.log(`[v0] Inserted ${songs.length} songs`)

    // Seed Users (at least 50 users)
    console.log("[v0] Seeding users...")
    const users = []
    const firstNames = [
      "Carlos",
      "Maria",
      "Jose",
      "Ana",
      "Luis",
      "Sofia",
      "Roberto",
      "Isabella",
      "Diego",
      "Valentina",
      "Andrés",
      "Camila",
      "Miguel",
      "Laura",
      "Fernando",
      "Daniela",
      "Jorge",
      "Gabriela",
      "Ricardo",
      "Elena",
      "Pablo",
      "Carmen",
      "Manuel",
      "Rosa",
      "Antonio",
      "Patricia",
      "Francisco",
      "Lucia",
      "Rafael",
      "Monica",
      "Pedro",
      "Claudia",
      "Javier",
      "Sandra",
      "Alejandro",
      "Teresa",
      "Raul",
      "Angela",
      "Sergio",
      "Beatriz",
      "Oscar",
      "Julia",
      "Hector",
      "Victoria",
      "Enrique",
      "Adriana",
      "Alberto",
      "Natalia",
      "Guillermo",
      "Veronica",
    ]

    const lastNames = [
      "Garcia",
      "Rodriguez",
      "Martinez",
      "Hernandez",
      "Lopez",
      "Gonzalez",
      "Perez",
      "Sanchez",
      "Ramirez",
      "Torres",
      "Flores",
      "Rivera",
      "Gomez",
      "Diaz",
      "Cruz",
      "Reyes",
      "Morales",
      "Gutierrez",
      "Ortiz",
      "Mendez",
    ]

    const guatemalanCities = ["Guatemala City", "Antigua", "Quetzaltenango", "Escuintla", "Mixco"]

    for (let i = 0; i < 50; i++) {
      const firstName = randomItem(firstNames)
      const lastName = randomItem(lastNames)
      const daysInactive = Math.random() > 0.85 ? 30 + Math.floor(Math.random() * 20) : Math.floor(Math.random() * 29)

      users.push({
        _id: new ObjectId(),
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@email.com`,
        name: `${firstName} ${lastName}`,
        age: 18 + Math.floor(Math.random() * 47),
        country: "Guatemala",
        subscriptionType: Math.random() > 0.35 ? "Premium" : "Free",
        createdAt: randomDateInLastDays(365),
        lastActiveAt: randomDateInLastDays(daysInactive),
      })
    }

    await db.collection("users").insertMany(users)
    console.log(`[v0] Inserted ${users.length} users`)

    // Seed Streams (at least 2000 streams)
    console.log("[v0] Seeding streams (this may take a moment)...")
    const streams = []
    const reggaetonSongs = songs.filter((s) => s.genre === "Reggaeton")
    const badBunnySongsList = songs.filter((s) => s.artistId === artists[0]._id.toString())

    for (let i = 0; i < 2000; i++) {
      const user = randomItem(users)
      const song = randomItem(songs)
      const playedAt = randomDateInLastDays(60)
      const completionRate = 0.5 + Math.random() * 0.5

      streams.push({
        _id: new ObjectId(),
        userId: user._id.toString(),
        songId: song._id.toString(),
        artistId: song.artistId,
        playedAt: playedAt,
        durationPlayed: Math.floor(song.durationSeconds * completionRate),
        completionRate: completionRate,
        country: "Guatemala",
      })
    }

    // Add extra streams for reggaeton songs to populate demographics query
    for (let i = 0; i < 500; i++) {
      const user = randomItem(users)
      const song = randomItem(reggaetonSongs)
      const playedAt = randomDateInLastDays(60)
      const completionRate = 0.5 + Math.random() * 0.5

      streams.push({
        _id: new ObjectId(),
        userId: user._id.toString(),
        songId: song._id.toString(),
        artistId: song.artistId,
        playedAt: playedAt,
        durationPlayed: Math.floor(song.durationSeconds * completionRate),
        completionRate: completionRate,
        country: "Guatemala",
      })
    }

    // Add extra streams for Bad Bunny heavy users
    const heavyUsersList = users.slice(0, 5)
    for (const heavyUser of heavyUsersList) {
      const numStreams = 50 + Math.floor(Math.random() * 40)
      for (let i = 0; i < numStreams; i++) {
        const song = randomItem(badBunnySongsList)
        const playedAt = randomDateInLastDays(60)
        const completionRate = 0.7 + Math.random() * 0.3

        streams.push({
          _id: new ObjectId(),
          userId: heavyUser._id.toString(),
          songId: song._id.toString(),
          artistId: song.artistId,
          playedAt: playedAt,
          durationPlayed: Math.floor(song.durationSeconds * completionRate),
          completionRate: completionRate,
          country: "Guatemala",
        })
      }
    }

    await db.collection("streams").insertMany(streams)
    console.log(`[v0] Inserted ${streams.length} streams`)

    // Print summary
    console.log("\n[v0] ===== SEEDING COMPLETE =====")
    console.log(`[v0] Total users: ${users.length}`)
    console.log(`[v0] Total artists: ${artists.length}`)
    console.log(`[v0] Total songs: ${songs.length}`)
    console.log(`[v0] Total streams: ${streams.length}`)
    console.log("[v0] ================================\n")
  } catch (error) {
    console.error("[v0] Error seeding database:", error)
    throw error
  } finally {
    await client.close()
  }
}

seedDatabase()
