import { createClient } from '@/src/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()

  // 1. Route Protection (The Guest Check)
  // If we find a user session, bounce them straight to the dashboard.
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    redirect('/todos')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md">
        {/* Optional: A placeholder for your app's logo */}
        <div className="flex justify-center mb-8">
          <span className="text-2xl font-bold tracking-tight text-primary">
            TaskMaster
          </span>
        </div>
        
        {/* This is where your login/page.tsx or signup/page.tsx will be injected */}
        {children}
      </div>
    </div>
  )
}