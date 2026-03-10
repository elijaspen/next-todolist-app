import type { Database } from './database';

export type Todo = Database['public']['Tables']['todos']['Row'];
export type TodoInsert = Database['public']['Tables']['todos']['Insert'];
export type TodoUpdate = Database['public']['Tables']['todos']['Update'];

export type Priority = 'low' | 'medium' | 'high';
export type FilterStatus = 'all' | 'completed' | 'incomplete';
