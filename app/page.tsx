import { Music2, TrendingUp, Users, Crown, UserX } from "lucide-react"
import { RoyaltiesReport } from "@/components/royalties-report"
import { TopSongsRegional } from "@/components/top-songs-regional"
import { ZombieUsers } from "@/components/zombie-users"
import { GenreDemographics } from "@/components/genre-demographics"
import { HeavyUsers } from "@/components/heavy-users"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Music2 className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-foreground">Apple Music</h1>
                <p className="text-sm text-muted-foreground">Analytics Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <select className="rounded-lg border border-input bg-background px-3 py-2 text-sm">
                <option>Last 30 days</option>
                <option>Last 7 days</option>
                <option>Last 90 days</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Streams</p>
                <p className="mt-2 text-3xl font-bold text-foreground">2.4M</p>
                <p className="mt-1 text-xs text-chart-1">+12.5% from last month</p>
              </div>
              <TrendingUp className="h-8 w-8 text-chart-1" />
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Users</p>
                <p className="mt-2 text-3xl font-bold text-foreground">48.2K</p>
                <p className="mt-1 text-xs text-chart-2">+8.3% from last month</p>
              </div>
              <Users className="h-8 w-8 text-chart-2" />
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Premium Users</p>
                <p className="mt-2 text-3xl font-bold text-foreground">32.1K</p>
                <p className="mt-1 text-xs text-chart-3">+5.2% from last month</p>
              </div>
              <Crown className="h-8 w-8 text-chart-3" />
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Churn Risk</p>
                <p className="mt-2 text-3xl font-bold text-foreground">1.2K</p>
                <p className="mt-1 text-xs text-destructive">+2.1% from last month</p>
              </div>
              <UserX className="h-8 w-8 text-destructive" />
            </div>
          </div>
        </div>

        {/* Analytics Sections */}
        <div className="space-y-8">
          <RoyaltiesReport />
          <TopSongsRegional />
          <ZombieUsers />
          <GenreDemographics />
          <HeavyUsers />
        </div>
      </main>
    </div>
  )
}
