export type Database = {
    public: {
        Tables: {
            todos: {
                Row: {
                    id: string
                    user_id: string
                    title: string
                    description: string | null
                    is_completed: boolean
                    priority: 'low' | 'medium' | 'high'
                }
                Insert: {
                    id?: string
                    user_id: string
                    title: string
                    description?: string | null
                    is_completed?: boolean
                    priority?: 'low' | 'medium' | 'high'
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    title?: string
                    description?: string | null
                    is_completed?: boolean
                    priority?: 'low' | 'medium' | 'high'
                    updated_at?: string
                }
            }
        }
    }
}