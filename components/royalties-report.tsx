"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { DollarSign } from "lucide-react"

const data = [
  { artist: "Bad Bunny", seconds: 2847600, revenue: 4271.4 },
  { artist: "Taylor Swift", seconds: 2156400, revenue: 3234.6 },
  { artist: "Drake", seconds: 1892100, revenue: 2838.15 },
  { artist: "The Weeknd", seconds: 1654800, revenue: 2482.2 },
  { artist: "Ed Sheeran", seconds: 1432200, revenue: 2148.3 },
]

export function RoyaltiesReport() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              Artist Royalties Report
            </CardTitle>
            <CardDescription>Total play time and revenue per artist (Last 30 days)</CardDescription>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-foreground">$15,974.65</p>
            <p className="text-sm text-muted-foreground">Total royalties</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="artist" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
              formatter={(value: number, name: string) => {
                if (name === "seconds") return [(value / 3600).toFixed(1) + " hours", "Play Time"]
                if (name === "revenue") return ["$" + value.toFixed(2), "Revenue"]
                return [value, name]
              }}
            />
            <Bar dataKey="seconds" fill="hsl(var(--chart-1))" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
