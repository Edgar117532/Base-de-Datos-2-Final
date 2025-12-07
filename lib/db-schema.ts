// MongoDB Schema Definitions for Apple Music Analytics

export interface User {
  _id: string
  email: string
  name: string
  age: number
  country: string
  subscriptionType: "Free" | "Premium"
  createdAt: Date
  lastActiveAt: Date
}

export interface Artist {
  _id: string
  name: string
  genre: string
  country: string
  verified: boolean
  monthlyListeners: number
}

export interface Song {
  _id: string
  title: string
  artistId: string
  artistName: string
  genre: string
  durationSeconds: number
  releaseDate: Date
  album: string
}

export interface Stream {
  _id: string
  userId: string
  songId: string
  artistId: string
  playedAt: Date
  durationPlayed: number
  completionRate: number
  country: string
}
