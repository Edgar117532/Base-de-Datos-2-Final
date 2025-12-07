export default function SimpleDashboard() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-foreground mb-4">Apple Music Analytics Dashboard</h1>
        <p className="text-muted-foreground mb-8">Sistema funcionando correctamente</p>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">Total Streams</p>
            <p className="mt-2 text-3xl font-bold text-foreground">2.4M</p>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">Active Users</p>
            <p className="mt-2 text-3xl font-bold text-foreground">48.2K</p>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">Premium Users</p>
            <p className="mt-2 text-3xl font-bold text-foreground">32.1K</p>
          </div>

          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm text-muted-foreground">Churn Risk</p>
            <p className="mt-2 text-3xl font-bold text-foreground">1.2K</p>
          </div>
        </div>
      </div>
    </div>
  )
}
