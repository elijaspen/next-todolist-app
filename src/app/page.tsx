import Link from 'next/link'
import { Button } from '@/src/app/components/ui/button'
import { createClient } from '@/src/lib/supabase/server'

export default async function LandingPage() {
  const supabase = await createClient()
  
  // Check if someone is already logged in
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background text-foreground bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-muted/50 via-background to-background">
      <div className="text-center max-w-3xl px-6">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl mb-6">
          Manage your tasks with <span className="text-primary">Next.js</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          A production-ready Todo app built with the modern stack. Supabase for the backend, Server Actions for the logic, and Tailwind for the polish.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {user ? (
            // If they are logged in, show a dashboard button
            <Link href="/todos">
              <Button size="lg" className="w-full sm:w-auto">
                Go to Dashboard
              </Button>
            </Link>
          ) : (
            // If they are logged out, show auth buttons
            <>
              <Link href="/login">
                <Button size="lg" className="w-full sm:w-auto">
                  Log In
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Create Account
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}