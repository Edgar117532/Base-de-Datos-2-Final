"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Music } from "lucide-react"

const songs = [
  { rank: 1, title: "WHERE SHE GOES", artist: "Bad Bunny", plays: 15420, trend: "up" },
  { rank: 2, title: "Cruel Summer", artist: "Taylor Swift", plays: 13280, trend: "up" },
  { rank: 3, title: "Paint The Town Red", artist: "Doja Cat", plays: 12150, trend: "same" },
  { rank: 4, title: "Snooze", artist: "SZA", plays: 11890, trend: "down" },
  { rank: 5, title: "Flowers", artist: "Miley Cyrus", plays: 10540, trend: "up" },
  { rank: 6, title: "vampire", artist: "Olivia Rodrigo", plays: 9870, trend: "up" },
  { rank: 7, title: "Greedy", artist: "Tate McRae", plays: 9320, trend: "up" },
  { rank: 8, title: "Is It Over Now?", artist: "Taylor Swift", plays: 8950, trend: "new" },
  { rank: 9, title: "Strangers", artist: "Kenya Grace", plays: 8420, trend: "same" },
  { rank: 10, title: "Seven", artist: "Jung Kook", plays: 7890, trend: "down" },
]

export function TopSongsRegional() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Music className="h-5 w-5 text-primary" />
              Top 10 Regional Chart
            </CardTitle>
            <CardDescription>Most played songs in Guatemala (Last 7 days)</CardDescription>
          </div>
          <Badge variant="secondary" className="text-sm">
            Guatemala
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Rank</TableHead>
              <TableHead>Song</TableHead>
              <TableHead>Artist</TableHead>
              <TableHead className="text-right">Plays</TableHead>
              <TableHead className="w-20 text-center">Trend</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {songs.map((song) => (
              <TableRow key={song.rank}>
                <TableCell className="font-bold">{song.rank}</TableCell>
                <TableCell className="font-medium">{song.title}</TableCell>
                <TableCell className="text-muted-foreground">{song.artist}</TableCell>
                <TableCell className="text-right">{song.plays.toLocaleString()}</TableCell>
                <TableCell className="text-center">
                  {song.trend === "up" && <TrendingUp className="inline h-4 w-4 text-chart-1" />}
                  {song.trend === "down" && <TrendingUp className="inline h-4 w-4 rotate-180 text-destructive" />}
                  {song.trend === "new" && (
                    <Badge variant="secondary" className="text-xs">
                      NEW
                    </Badge>
                  )}
                  {song.trend === "same" && <span className="text-muted-foreground">—</span>}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
