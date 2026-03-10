import { createClient } from '@/src/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Button } from '@/src/app/components/ui/button'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  // 1. Route Protection: Grab the user. If they don't exist, boot them to login.
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/login')
  }

  // 2. The Log Out Server Action
  async function signOut() {
    'use server'
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/login')
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Navigation Bar */}
      <header className="border-b bg-card">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="font-semibold text-lg tracking-tight">
            Task Dashboard
          </h1>
          
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline-block">
              {user.email}
            </span>
            {/* We use a form here so the Server Action can run without needing 'use client' */}
            <form action={signOut}>
              <Button variant="outline" size="sm">
                Log Out
              </Button>
            </form>
          </div>
        </div>
      </header>

      {/* Main Page Content (This is where your todos/page.tsx will inject) */}
      <main className="flex-1 max-w-4xl mx-auto px-4 py-8 w-full">
        {children}
      </main>
    </div>
  )
}