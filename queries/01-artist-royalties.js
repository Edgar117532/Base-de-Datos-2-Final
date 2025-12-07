// Query 1: Artist Royalties Report
// Calculate total seconds played per artist in the last 30 days

import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DB_NAME = "apple_music_analytics"

async function getArtistRoyalties() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("[v0] Connected to MongoDB")

    const db = client.db(DB_NAME)
    const streams = db.collection("streams")

    // Calculate date 30 days ago
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    console.log(`[v0] Calculating royalties from ${thirtyDaysAgo.toISOString()} to now...`)

    const result = await streams
      .aggregate([
        // Filter streams from last 30 days
        {
          $match: {
            playedAt: { $gte: thirtyDaysAgo },
          },
        },
        // Group by artistId and sum the duration played
        {
          $group: {
            _id: "$artistId",
            totalSeconds: { $sum: "$durationPlayed" },
            totalStreams: { $sum: 1 },
          },
        },
        // Lookup artist information
        {
          $lookup: {
            from: "artists",
            localField: "_id",
            foreignField: "_id",
            as: "artistInfo",
          },
        },
        // Unwind the artist info array
        {
          $unwind: "$artistInfo",
        },
        // Calculate revenue (assuming $0.0015 per second played)
        {
          $project: {
            artistId: "$_id",
            artistName: "$artistInfo.name",
            genre: "$artistInfo.genre",
            totalSeconds: 1,
            totalHours: { $divide: ["$totalSeconds", 3600] },
            totalStreams: 1,
            estimatedRevenue: { $multiply: ["$totalSeconds", 0.0015] },
          },
        },
        // Sort by total seconds descending
        {
          $sort: { totalSeconds: -1 },
        },
      ])
      .toArray()

    console.log("\n[v0] ===== ARTIST ROYALTIES REPORT (Last 30 Days) =====\n")

    result.forEach((artist, index) => {
      console.log(`${index + 1}. ${artist.artistName} (${artist.genre})`)
      console.log(`   Total Seconds: ${artist.totalSeconds.toLocaleString()}`)
      console.log(`   Total Hours: ${artist.totalHours.toFixed(2)}`)
      console.log(`   Total Streams: ${artist.totalStreams.toLocaleString()}`)
      console.log(`   Estimated Revenue: $${artist.estimatedRevenue.toFixed(2)}`)
      console.log("")
    })

    const totalRevenue = result.reduce((sum, artist) => sum + artist.estimatedRevenue, 0)
    console.log(`[v0] TOTAL ROYALTIES: $${totalRevenue.toFixed(2)}\n`)

    return result
  } catch (error) {
    console.error("[v0] Error executing query:", error)
    throw error
  } finally {
    await client.close()
  }
}

getArtistRoyalties()
