'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createTodo } from '@/src/lib/todos'
import { Button } from '@/src/app/components/ui/button'
import { Input } from '@/src/app/components/ui/input'
import { cn } from '@/lib/utils'
import type { Priority } from '@/src/types'

const PRIORITIES: Priority[] = ['low', 'medium', 'high']

export function CreateTodoForm() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return

    setIsLoading(true)
    try {
      await createTodo({ title: title.trim(), priority })
      setTitle('')
      router.refresh() // Re-fetch server data without full page reload
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <Input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task..."
        disabled={isLoading}
        className="flex-1"
      />
      {/* Priority selector */}
      <div className="flex gap-1">
        {PRIORITIES.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPriority(p)}
            className={cn(
              "px-2 py-1 rounded text-xs font-medium capitalize border transition-colors",
              priority === p
                ? p === 'high' ? 'bg-red-500 text-white border-red-500'
                  : p === 'medium' ? 'bg-yellow-500 text-white border-yellow-500'
                  : 'bg-green-500 text-white border-green-500'
                : 'bg-background border-border hover:bg-muted'
            )}
          >
            {p}
          </button>
        ))}
      </div>
      <Button type="submit" disabled={isLoading || !title.trim()}>
        {isLoading ? 'Adding...' : 'Add'}
      </Button>
    </form>
  )
}