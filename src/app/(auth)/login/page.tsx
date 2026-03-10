import { createClient } from '@/src/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Button } from '@/src/app/components/ui/button'
import { Input } from '@/src/app/components/ui/input'
import Link from 'next/link'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>
}) {
  const params = await searchParams
  
  async function login(formData: FormData) {
    'use server'
    const supabase = await createClient()
    
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      throw new Error(error.message)
    }

    // Success! Redirect straight to the dashboard.
    redirect('/todos')
  }

  return (
    <div className="max-w-sm mx-auto mt-20 p-6 border rounded-lg bg-card text-card-foreground shadow-sm">
      <h1 className="text-2xl font-bold mb-6 text-center">Welcome Back</h1>
      
      {params?.message && (
        <p className="mt-4 p-4 bg-muted text-muted-foreground text-center text-sm mb-4 rounded">
          {params.message}
        </p>
      )}

      <form action={login} className="flex flex-col gap-4">
        <Input 
          id="email" 
          name="email" 
          type="email" 
          required 
          placeholder="Email address" 
        />
        <Input 
          id="password" 
          name="password" 
          type="password" 
          required 
          placeholder="Password" 
        />
        <Button type="submit" className="w-full">
          Sign In
        </Button>
      </form>

      <div className="mt-4 text-center text-sm">
        Don&apos;t have an account?{' '}
        {/* UPDATED: Link points to /signup */}
        <Link href="/signup" className="underline text-primary hover:text-primary/80">
          Sign up here
        </Link>
      </div>
    </div>
  )
}