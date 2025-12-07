const MONGODB_URI = process.env.MONGODB_URI || "mongodb://admin:password123@localhost:27017?authSource=admin"
const DB_NAME = "apple_music_analytics"

console.log("[v0] ===================================")
console.log("[v0] APPLE MUSIC ANALYTICS - ALL QUERIES")
console.log("[v0] ===================================\n")

async function runAllQueries() {
  console.log("[v0] Starting all analytics queries...\n")

  try {
    // Import and run each query
    await import("./01-artist-royalties.js")
    console.log("\n[v0] -----------------------------------\n")

    await import("./02-top-regional-songs.js")
    console.log("\n[v0] -----------------------------------\n")

    await import("./03-zombie-users.js")
    console.log("\n[v0] -----------------------------------\n")

    await import("./04-genre-demographics.js")
    console.log("\n[v0] -----------------------------------\n")

    await import("./05-heavy-users.js")
    console.log("\n[v0] -----------------------------------\n")

    console.log("[v0] All queries completed successfully!")
  } catch (error) {
    console.error("[v0] Error running queries:", error)
    process.exit(1)
  }
}

runAllQueries()
