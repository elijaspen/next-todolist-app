'use server'

import { createClient } from '@/src/lib/supabase/server'
import type { Todo, TodoInsert, TodoUpdate } from '@/src/types'

export async function getTodos(): Promise<Todo[]> {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw new Error(error.message)
  return data ?? []
}

export async function createTodo(input: Omit<TodoInsert, 'user_id'>) {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  const { data, error } = await supabase
    .from('todos')
    .insert({ ...input, user_id: user.id } as TodoInsert)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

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

export async function deleteTodo(id: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('todos')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)
}

export async function toggleTodo(id: string, is_completed: boolean) {
  return updateTodo(id, { is_completed })
}