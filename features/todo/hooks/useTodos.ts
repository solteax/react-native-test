import { Todo, TodoId, TodoTitle } from "@/features/todo/types/todo"
import { defaultTodos, STORAGE_KEY } from "@/shared/constants/todo"
import { usePersistentState } from "./usePersistentState"

export const useTodos = () => {
  const [todos, setTodos] = usePersistentState<Todo[]>(STORAGE_KEY, defaultTodos)

  const onAddTodo = (title: TodoTitle) => {
    const newTodo: Todo = {
      id: Number(new Date()),
      title,
      isCompleted: false,
    }
    todos && setTodos([...todos, newTodo])
  }

  const onDeleteTodo = (id: TodoId) => {
    todos && setTodos(todos.filter((todo) => todo.id !== id))
  }

  const onToggleTodo = (id: TodoId) => {
    todos &&
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
        )
      )
  }

  const onUpdateTodo = (id: TodoId, title: TodoTitle) => {
    todos && setTodos(todos.map((todo) => (todo.id === id ? { ...todo, title } : todo)))
  }

  return { todos, onAddTodo, onDeleteTodo, onToggleTodo, onUpdateTodo }
}
