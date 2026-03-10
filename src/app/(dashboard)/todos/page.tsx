import { getTodos } from '@/src/lib/todos'
import { TodoList } from '@/src/app/components/shared/TodoList'
import { CreateTodoForm} from '@/src/app/components/shared/CreateTodoForm'

export default async function TodosPage() {
    const todos = await getTodos()

    return (
        <div className= "max-w-2xl mx-auto py-8 px-4">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">My Todos</h1>
                <p className="text-muted-foreground mt-1">
                    {todos.filter(t => !t.is_completed).length} tasks remaining
                </p>
            </div>

            <CreateTodoForm />

            <TodoList initialTodos={todos} />

        </div>
    )
}
