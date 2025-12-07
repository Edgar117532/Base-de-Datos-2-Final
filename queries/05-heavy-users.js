// Query 5: Heavy Users
// Top 5 users who listened to the most unique Bad Bunny songs

import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DB_NAME = "apple_music_analytics"

async function getHeavyUsers() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("[v0] Connected to MongoDB")

    const db = client.db(DB_NAME)
    const streams = db.collection("streams")
    const artists = db.collection("artists")

    // Find Bad Bunny's artist ID
    const badBunny = await artists.findOne({ name: "Bad Bunny" })
    if (!badBunny) {
      throw new Error("Bad Bunny not found in database")
    }

    console.log(`[v0] Finding heavy users for Bad Bunny (ID: ${badBunny._id})...`)

    const result = await streams
      .aggregate([
        // Filter streams for Bad Bunny songs only
        {
          $match: {
            artistId: badBunny._id.toString(),
          },
        },
        // Group by user and collect unique songs
        {
          $group: {
            _id: "$userId",
            uniqueSongs: { $addToSet: "$songId" },
            totalStreams: { $sum: 1 },
            totalDuration: { $sum: "$durationPlayed" },
          },
        },
        // Count unique songs
        {
          $addFields: {
            uniqueSongCount: { $size: "$uniqueSongs" },
          },
        },
        // Lookup user information
        {
          $lookup: {
            from: "users",
            let: { userId: { $toObjectId: "$_id" } },
            pipeline: [{ $match: { $expr: { $eq: ["$_id", "$$userId"] } } }],
            as: "userInfo",
          },
        },
        // Unwind user info
        {
          $unwind: "$userInfo",
        },
        // Project final fields
        {
          $project: {
            userId: "$_id",
            name: "$userInfo.name",
            email: "$userInfo.email",
            age: "$userInfo.age",
            subscriptionType: "$userInfo.subscriptionType",
            uniqueSongCount: 1,
            totalStreams: 1,
            totalHoursListened: { $divide: ["$totalDuration", 3600] },
          },
        },
        // Sort by unique song count descending
        {
          $sort: { uniqueSongCount: -1 },
        },
        // Limit to top 5
        {
          $limit: 5,
        },
      ])
      .toArray()

    console.log("\n[v0] ===== TOP 5 BAD BUNNY HEAVY USERS =====\n")

    result.forEach((user, index) => {
      console.log(`${index + 1}. ${user.name} (${user.email})`)
      console.log(`   User ID: ${user.userId}`)
      console.log(`   Age: ${user.age} | Subscription: ${user.subscriptionType}`)
      console.log(`   Unique Bad Bunny Songs: ${user.uniqueSongCount}`)
      console.log(`   Total Streams: ${user.totalStreams.toLocaleString()}`)
      console.log(`   Total Hours Listened: ${user.totalHoursListened.toFixed(2)}`)
      console.log("")
    })

    // Calculate engagement metrics
    const avgUniqueSongs = result.reduce((sum, u) => sum + u.uniqueSongCount, 0) / result.length
    const avgStreams = result.reduce((sum, u) => sum + u.totalStreams, 0) / result.length
    const totalHours = result.reduce((sum, u) => sum + u.totalHoursListened, 0)

    console.log("[v0] ===== ENGAGEMENT METRICS =====")
    console.log(`[v0] Average unique songs per heavy user: ${avgUniqueSongs.toFixed(1)}`)
    console.log(`[v0] Average streams per heavy user: ${avgStreams.toFixed(1)}`)
    console.log(`[v0] Total hours from top 5 users: ${totalHours.toFixed(2)}`)
    console.log(`[v0] Artist loyalty: High (exploring ${avgUniqueSongs.toFixed(0)} different songs)\n`)

    return result
  } catch (error) {
    console.error("[v0] Error executing query:", error)
    throw error
  } finally {
    await client.close()
  }
}

getHeavyUsers()
