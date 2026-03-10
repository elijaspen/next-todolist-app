import { createClient } from '@/src/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Button } from '@/src/app/components/ui/button'
import { Input } from '@/src/app/components/ui/input'
import Link from 'next/link'

export default function SignupPage() {
  async function signup(formData: FormData) {
    'use server'
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string

    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      throw new Error(error.message)
    }

    // UPDATED: Redirects to /login instead of /auth/login
    redirect('/login?message=Check your email to continue sign in process')
  }

  return (
    <div className="max-w-sm mx-auto mt-20 p-6 border rounded-lg bg-card text-card-foreground shadow-sm">
      <h1 className="text-2xl font-bold mb-6 text-center">Create an Account</h1>
      
      <form action={signup} className="flex flex-col gap-4">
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
          placeholder="Password (min 6 characters)" 
          minLength={6}
        />
        <Button type="submit" className="w-full">
          Sign Up
        </Button>
      </form>

      <div className="mt-4 text-center text-sm">
        Already have an account?{' '}
        {/* UPDATED: Link points to /login */}
        <Link href="/login" className="underline text-primary hover:text-primary/80">
          Log in here
        </Link>
      </div>
    </div>
  )
}