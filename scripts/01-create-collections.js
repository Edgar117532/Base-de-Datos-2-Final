// Script to create MongoDB collections and indexes

import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://admin:password123@localhost:27017?authSource=admin"
const DB_NAME = "apple_music_analytics"

async function createCollections() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("[v0] Connected to MongoDB")

    const db = client.db(DB_NAME)

    // Create collections
    const collections = ["users", "artists", "songs", "streams"]

    for (const collectionName of collections) {
      try {
        await db.createCollection(collectionName)
        console.log(`[v0] Created collection: ${collectionName}`)
      } catch (error) {
        console.log(`[v0] Collection ${collectionName} already exists`)
      }
    }

    // Create indexes for better query performance

    // Users indexes
    await db.collection("users").createIndex({ email: 1 }, { unique: true })
    await db.collection("users").createIndex({ subscriptionType: 1 })
    await db.collection("users").createIndex({ lastActiveAt: 1 })
    await db.collection("users").createIndex({ country: 1 })
    console.log("[v0] Created indexes for users collection")

    // Artists indexes
    await db.collection("artists").createIndex({ name: 1 }, { unique: true })
    await db.collection("artists").createIndex({ genre: 1 })
    console.log("[v0] Created indexes for artists collection")

    // Songs indexes
    await db.collection("songs").createIndex({ artistId: 1 })
    await db.collection("songs").createIndex({ genre: 1 })
    await db.collection("songs").createIndex({ title: 1, artistId: 1 })
    console.log("[v0] Created indexes for songs collection")

    // Streams indexes (most important for analytics)
    await db.collection("streams").createIndex({ userId: 1 })
    await db.collection("streams").createIndex({ songId: 1 })
    await db.collection("streams").createIndex({ artistId: 1 })
    await db.collection("streams").createIndex({ playedAt: -1 })
    await db.collection("streams").createIndex({ country: 1, playedAt: -1 })
    await db.collection("streams").createIndex({ userId: 1, playedAt: -1 })
    console.log("[v0] Created indexes for streams collection")

    console.log("[v0] All collections and indexes created successfully!")
  } catch (error) {
    console.error("[v0] Error creating collections:", error)
    throw error
  } finally {
    await client.close()
  }
}

createCollections()
