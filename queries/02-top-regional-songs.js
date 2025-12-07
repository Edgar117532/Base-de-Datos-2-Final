// Query 2: Top 10 Regional Songs
// Most played songs in Guatemala in the last 7 days

import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DB_NAME = "apple_music_analytics"

async function getTopRegionalSongs() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("[v0] Connected to MongoDB")

    const db = client.db(DB_NAME)
    const streams = db.collection("streams")

    // Calculate date 7 days ago
    const sevenDaysAgo = new Date()
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)

    console.log(`[v0] Finding top songs in Guatemala from ${sevenDaysAgo.toISOString()} to now...`)

    const result = await streams
      .aggregate([
        // Filter streams from last 7 days in Guatemala
        {
          $match: {
            playedAt: { $gte: sevenDaysAgo },
            country: "Guatemala",
          },
        },
        // Group by songId and count plays
        {
          $group: {
            _id: "$songId",
            totalPlays: { $sum: 1 },
            uniqueUsers: { $addToSet: "$userId" },
          },
        },
        // Count unique users
        {
          $addFields: {
            uniqueUserCount: { $size: "$uniqueUsers" },
          },
        },
        // Lookup song information
        {
          $lookup: {
            from: "songs",
            let: { songId: { $toObjectId: "$_id" } },
            pipeline: [{ $match: { $expr: { $eq: ["$_id", "$$songId"] } } }],
            as: "songInfo",
          },
        },
        // Unwind the song info array
        {
          $unwind: "$songInfo",
        },
        // Project final fields
        {
          $project: {
            songId: "$_id",
            title: "$songInfo.title",
            artist: "$songInfo.artistName",
            genre: "$songInfo.genre",
            totalPlays: 1,
            uniqueUserCount: 1,
          },
        },
        // Sort by total plays descending
        {
          $sort: { totalPlays: -1 },
        },
        // Limit to top 10
        {
          $limit: 10,
        },
      ])
      .toArray()

    console.log("\n[v0] ===== TOP 10 SONGS IN GUATEMALA (Last 7 Days) =====\n")

    result.forEach((song, index) => {
      console.log(`${index + 1}. "${song.title}" by ${song.artist}`)
      console.log(`   Genre: ${song.genre}`)
      console.log(`   Total Plays: ${song.totalPlays.toLocaleString()}`)
      console.log(`   Unique Listeners: ${song.uniqueUserCount.toLocaleString()}`)
      console.log("")
    })

    return result
  } catch (error) {
    console.error("[v0] Error executing query:", error)
    throw error
  } finally {
    await client.close()
  }
}

getTopRegionalSongs()
