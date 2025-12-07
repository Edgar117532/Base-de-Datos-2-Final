// Query 3: Zombie Premium Users
// Premium users who haven't played anything in 30 days

import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017"
const DB_NAME = "apple_music_analytics"

async function getZombieUsers() {
  const client = new MongoClient(MONGODB_URI)

  try {
    await client.connect()
    console.log("[v0] Connected to MongoDB")

    const db = client.db(DB_NAME)
    const users = db.collection("users")

    // Calculate date 30 days ago
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    console.log(`[v0] Finding Premium users inactive since before ${thirtyDaysAgo.toISOString()}...`)

    const result = await users
      .aggregate([
        // Filter Premium users with last activity more than 30 days ago
        {
          $match: {
            subscriptionType: "Premium",
            lastActiveAt: { $lt: thirtyDaysAgo },
          },
        },
        // Calculate days inactive
        {
          $addFields: {
            daysInactive: {
              $ceil: {
                $divide: [{ $subtract: [new Date(), "$lastActiveAt"] }, 1000 * 60 * 60 * 24],
              },
            },
          },
        },
        // Project relevant fields
        {
          $project: {
            userId: "$_id",
            name: 1,
            email: 1,
            age: 1,
            country: 1,
            subscriptionType: 1,
            lastActiveAt: 1,
            daysInactive: 1,
            createdAt: 1,
          },
        },
        // Sort by days inactive (most inactive first)
        {
          $sort: { daysInactive: -1 },
        },
      ])
      .toArray()

    console.log("\n[v0] ===== ZOMBIE PREMIUM USERS (Inactive 30+ Days) =====\n")
    console.log(`[v0] Total zombie users found: ${result.length}\n`)

    result.forEach((user, index) => {
      console.log(`${index + 1}. ${user.name} (${user.email})`)
      console.log(`   User ID: ${user.userId}`)
      console.log(`   Age: ${user.age} | Country: ${user.country}`)
      console.log(`   Subscription: ${user.subscriptionType}`)
      console.log(`   Last Active: ${user.lastActiveAt.toISOString()}`)
      console.log(`   Days Inactive: ${user.daysInactive}`)
      console.log("")
    })

    // Calculate churn risk statistics
    const avgDaysInactive = result.reduce((sum, u) => sum + u.daysInactive, 0) / result.length
    const highRiskCount = result.filter((u) => u.daysInactive > 45).length

    console.log("[v0] ===== CHURN RISK ANALYSIS =====")
    console.log(`[v0] Average days inactive: ${avgDaysInactive.toFixed(1)}`)
    console.log(`[v0] High risk users (45+ days): ${highRiskCount}`)
    console.log(`[v0] Churn risk percentage: ${((result.length / 50) * 100).toFixed(1)}% of total users\n`)

    return result
  } catch (error) {
    console.error("[v0] Error executing query:", error)
    throw error
  } finally {
    await client.close()
  }
}

getZombieUsers()
