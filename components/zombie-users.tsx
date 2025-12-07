"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { UserX, AlertTriangle } from "lucide-react"

const zombieUsers = [
  {
    id: "USR-8821",
    email: "carlos.mendez@email.com",
    lastActive: "32 days ago",
    subscription: "Premium",
    daysInactive: 32,
  },
  {
    id: "USR-7653",
    email: "maria.garcia@email.com",
    lastActive: "38 days ago",
    subscription: "Premium",
    daysInactive: 38,
  },
  {
    id: "USR-5432",
    email: "jose.rodriguez@email.com",
    lastActive: "31 days ago",
    subscription: "Premium",
    daysInactive: 31,
  },
  {
    id: "USR-9876",
    email: "ana.lopez@email.com",
    lastActive: "45 days ago",
    subscription: "Premium",
    daysInactive: 45,
  },
  {
    id: "USR-3210",
    email: "luis.martinez@email.com",
    lastActive: "34 days ago",
    subscription: "Premium",
    daysInactive: 34,
  },
  {
    id: "USR-6549",
    email: "sofia.hernandez@email.com",
    lastActive: "42 days ago",
    subscription: "Premium",
    daysInactive: 42,
  },
]

export function ZombieUsers() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <UserX className="h-5 w-5 text-destructive" />
              Zombie Premium Users
            </CardTitle>
            <CardDescription>Premium users with no activity in the last 30 days</CardDescription>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-1.5">
            <AlertTriangle className="h-4 w-4 text-destructive" />
            <span className="text-sm font-medium text-destructive">High Churn Risk</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User ID</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Last Active</TableHead>
              <TableHead>Subscription</TableHead>
              <TableHead className="text-right">Days Inactive</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {zombieUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-mono text-sm">{user.id}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell className="text-muted-foreground">{user.lastActive}</TableCell>
                <TableCell>
                  <Badge variant="secondary">{user.subscription}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <span className={user.daysInactive > 40 ? "font-bold text-destructive" : "text-foreground"}>
                    {user.daysInactive}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
