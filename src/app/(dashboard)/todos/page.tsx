import { getTodos } from '@/lib/todos'
import { TodoList } from '@/components/shared/TodoList'
import { CreateTodoForm} from '@/components/shared/CreateTodoForm'

export default async function TodosPage() {
    const todos = await getTodos()

    return (
        <div className= "max-w-2xl mx-auto py-8 px-4">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">My Todos</h1>
                <p className="text-muted-foreground mt-1">
                    {todos.filter(t => !t.is_completed).length} task remaining
                </p>
            </div>

            <CreateTodoForm />

            <TodoList initialTodos={todos} />

        </div>
    )
}
