// Query 4: Genre Demographics
// Age distribution of users who listen to Reggaeton

import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DB_NAME = "apple_music_analytics"

async function getGenreDemographics() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("[v0] Connected to MongoDB")

    const db = client.db(DB_NAME)
    const streams = db.collection("streams")

    console.log("[v0] Analyzing age demographics for Reggaeton listeners...")

    const result = await streams
      .aggregate([
        // Lookup song information to filter by genre
        {
          $lookup: {
            from: "songs",
            let: { songId: { $toObjectId: "$songId" } },
            pipeline: [{ $match: { $expr: { $eq: ["$_id", "$$songId"] } } }],
            as: "songInfo",
          },
        },
        // Unwind song info
        {
          $unwind: "$songInfo",
        },
        // Filter only Reggaeton songs
        {
          $match: {
            "songInfo.genre": "Reggaeton",
          },
        },
        // Get unique users who listened to Reggaeton
        {
          $group: {
            _id: "$userId",
            streamCount: { $sum: 1 },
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
        // Categorize by age groups
        {
          $bucket: {
            groupBy: "$userInfo.age",
            boundaries: [18, 25, 35, 45, 55, 100],
            default: "Other",
            output: {
              count: { $sum: 1 },
              users: {
                $push: {
                  name: "$userInfo.name",
                  age: "$userInfo.age",
                  streams: "$streamCount",
                },
              },
              avgStreams: { $avg: "$streamCount" },
            },
          },
        },
        // Format age group labels
        {
          $project: {
            ageGroup: {
              $switch: {
                branches: [
                  { case: { $eq: ["$_id", 18] }, then: "18-24" },
                  { case: { $eq: ["$_id", 25] }, then: "25-34" },
                  { case: { $eq: ["$_id", 35] }, then: "35-44" },
                  { case: { $eq: ["$_id", 45] }, then: "45-54" },
                  { case: { $eq: ["$_id", 55] }, then: "55+" },
                ],
                default: "Other",
              },
            },
            count: 1,
            avgStreams: { $round: ["$avgStreams", 1] },
            users: 1,
          },
        },
        // Sort by age group
        {
          $sort: { _id: 1 },
        },
      ])
      .toArray()

    // Calculate total and percentages
    const totalListeners = result.reduce((sum, group) => sum + group.count, 0)

    console.log("\n[v0] ===== REGGAETON LISTENER DEMOGRAPHICS =====\n")
    console.log(`[v0] Total Reggaeton Listeners: ${totalListeners}\n`)

    result.forEach((group) => {
      const percentage = ((group.count / totalListeners) * 100).toFixed(1)
      console.log(`${group.ageGroup} years: ${group.count} listeners (${percentage}%)`)
      console.log(`   Average streams per user: ${group.avgStreams}`)
      console.log("")
    })

    // Calculate median age
    const allAges = []
    result.forEach((group) => {
      group.users.forEach((user) => {
        allAges.push(user.age)
      })
    })
    allAges.sort((a, b) => a - b)
    const medianAge = allAges[Math.floor(allAges.length / 2)]

    console.log("[v0] ===== DEMOGRAPHIC INSIGHTS =====")
    console.log(`[v0] Median Age: ${medianAge} years`)
    console.log(`[v0] Primary Audience: ${result[0].ageGroup} age group`)
    console.log(`[v0] Most Engaged Group: ${result.sort((a, b) => b.avgStreams - a.avgStreams)[0].ageGroup}\n`)

    return result
  } catch (error) {
    console.error("[v0] Error executing query:", error)
    throw error
  } finally {
    await client.close()
  }
}

getGenreDemographics()
