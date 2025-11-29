import { Todo } from "@/features/todo/types/todo"

export const STORAGE_KEY = "todos"
export const defaultTodos: Todo[] = [
  {
    id: 1,
    title: "Buy groceries",
    isCompleted: false,
  },
  {
    id: 2,
    title: "Clean the house",
    isCompleted: true,
  },
  {
    id: 3,
    title: "Go for a walk",
    isCompleted: false,
  },
]
