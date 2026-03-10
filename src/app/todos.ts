'use server'

import { createClient } from '@/lib/supabase/server'
import type { TodoInsert, TodoUpdate } from '@/types'

// READ - Fetch all todos for the logged-in user
export async function getTodos() {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data
}

// CREATE - Add a new todo
export async function createTodo(input: Omit<TodoInsert, 'user_id'>) {
  const supabase = await createClient()
  
  // Get the current user
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { data, error } = await supabase
    .from('todos')
    .insert({ ...input, user_id: user.id })
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

// UPDATE - Edit a todo
export async function updateTodo(id: string, updates: TodoUpdate) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('todos')
    .update(updates)
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

// DELETE - Remove a todo
export async function deleteTodo(id: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('todos')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)
}

// TOGGLE - Quick complete/uncomplete
export async function toggleTodo(id: string, is_completed: boolean) {
  return updateTodo(id, { is_completed })
}