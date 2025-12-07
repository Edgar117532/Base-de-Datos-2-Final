"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { Users } from "lucide-react"

const ageData = [
  { name: "18-24", value: 3850, percentage: 42 },
  { name: "25-34", value: 2940, percentage: 32 },
  { name: "35-44", value: 1470, percentage: 16 },
  { name: "45-54", value: 735, percentage: 8 },
  { name: "55+", value: 185, percentage: 2 },
]

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
]

export function GenreDemographics() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Genre Demographics
            </CardTitle>
            <CardDescription>Age distribution of Reggaeton listeners</CardDescription>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-foreground">9,180</p>
            <p className="text-sm text-muted-foreground">Total listeners</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 lg:grid-cols-2">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={ageData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name}: ${percentage}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {ageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="flex flex-col justify-center space-y-4">
            {ageData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-4 w-4 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                  <span className="font-medium">{item.name} years</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-muted-foreground">{item.value.toLocaleString()}</span>
                  <span className="w-12 text-right font-bold">{item.percentage}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
