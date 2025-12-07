"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Crown, Music } from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"

const heavyUsers = [
  { id: 1, name: "Roberto Gómez", email: "roberto.g@email.com", uniqueSongs: 87, totalPlays: 342, initials: "RG" },
  { id: 2, name: "Isabella Cruz", email: "isabella.c@email.com", uniqueSongs: 76, totalPlays: 298, initials: "IC" },
  { id: 3, name: "Diego Morales", email: "diego.m@email.com", uniqueSongs: 68, totalPlays: 267, initials: "DM" },
  { id: 4, name: "Valentina Ruiz", email: "valentina.r@email.com", uniqueSongs: 61, totalPlays: 241, initials: "VR" },
  { id: 5, name: "Andrés Flores", email: "andres.f@email.com", uniqueSongs: 55, totalPlays: 223, initials: "AF" },
]

const chartData = heavyUsers.map((user) => ({
  name: user.name.split(" ")[0],
  songs: user.uniqueSongs,
}))

export function HeavyUsers() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-primary" />
              Top Heavy Users
            </CardTitle>
            <CardDescription>Users with most unique Bad Bunny songs played</CardDescription>
          </div>
          <Badge variant="secondary" className="gap-1">
            <Music className="h-3 w-3" />
            Bad Bunny
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            {heavyUsers.map((user) => (
              <div key={user.id} className="flex items-center justify-between rounded-lg border border-border p-4">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary text-primary-foreground">{user.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">{user.uniqueSongs}</p>
                  <p className="text-xs text-muted-foreground">unique songs</p>
                </div>
              </div>
            ))}
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
              <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="songs" fill="hsl(var(--chart-1))" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
