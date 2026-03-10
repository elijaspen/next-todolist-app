'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toggleTodo, deleteTodo, updateTodo } from '@/src/lib/todos'
import { cn } from '@/lib/utils'
import type { Todo, FilterStatus } from '@/src/types'
import { Trash2, Pencil, Check, X } from 'lucide-react'
import { Button } from '@/src/app/components/ui/button'
import { Input } from '@/src/app/components/ui/input'

interface TodoListProps {
  initialTodos: Todo[]
}

const PRIORITY_COLORS = {
  low: 'bg-green-100 text-green-700 border-green-200',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  high: 'bg-red-100 text-red-700 border-red-200',
}

export function TodoList({ initialTodos }: TodoListProps) {
  const router = useRouter()
  const [filter, setFilter] = useState<FilterStatus>('all')
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState('')

  // Client-side filter (no extra DB call needed)
  const filtered = initialTodos.filter((todo) => {
    if (filter === 'active' as FilterStatus) return !todo.is_completed
    if (filter === 'completed' as FilterStatus) return todo.is_completed
    return true
  })

  async function handleToggle(todo: Todo) {
    await toggleTodo(todo.id, !todo.is_completed)
    router.refresh()
  }

  async function handleDelete(id: string) {
    await deleteTodo(id)
    router.refresh()
  }

  function startEdit(todo: Todo) {
    setEditingId(todo.id)
    setEditTitle(todo.title)
  }

  async function saveEdit(id: string) {
    if (!editTitle.trim()) return
    await updateTodo(id, { title: editTitle.trim() })
    setEditingId(null)
    router.refresh()
  }

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex gap-1 mb-4 border-b">
        {(['all', 'active', 'completed'] as FilterStatus[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-2 text-sm font-medium capitalize -mb-px border-b-2 transition-colors",
              filter === f
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Todo items */}
      <ul className="space-y-2">
        {filtered.length === 0 && (
          <li className="text-center text-muted-foreground py-8">
            No tasks here! 🎉
          </li>
        )}
        {filtered.map((todo) => (
          <li
            key={todo.id}
            className={cn(
              "flex items-center gap-3 p-3 rounded-lg border bg-card transition-opacity",
              todo.is_completed && "opacity-60"
            )}
          >
            {/* Checkbox */}
            <button
              onClick={() => handleToggle(todo)}
              className={cn(
                "w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors",
                todo.is_completed
                  ? "bg-primary border-primary"
                  : "border-muted-foreground hover:border-primary"
              )}
            >
              {todo.is_completed && <Check size={12} className="text-primary-foreground" />}
            </button>

            {/* Title (or edit input) */}
            {editingId === todo.id ? (
              <div className="flex-1 flex gap-2">
                <Input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveEdit(todo.id)
                    if (e.key === 'Escape') setEditingId(null)
                  }}
                  autoFocus
                  className="h-7 text-sm"
                />
                <Button size="sm" variant="ghost" onClick={() => saveEdit(todo.id)}>
                  <Check size={14} />
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>
                  <X size={14} />
                </Button>
              </div>
            ) : (
              <span className={cn(
                "flex-1 text-sm",
                todo.is_completed && "line-through"
              )}>
                {todo.title}
              </span>
            )}

            {/* Priority badge */}
            <span className={cn(
              "text-xs px-2 py-0.5 rounded border capitalize font-medium",
              PRIORITY_COLORS[todo.priority]
            )}>
              {todo.priority}
            </span>

            {/* Actions */}
            {editingId !== todo.id && (
              <div className="flex gap-1">
                <Button size="sm" variant="ghost" onClick={() => startEdit(todo)}>
                  <Pencil size={14} />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-destructive hover:text-destructive"
                  onClick={() => handleDelete(todo.id)}
                >
                  <Trash2 size={14} />
                </Button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}