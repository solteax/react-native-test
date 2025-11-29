export type TodoId = number
export type TodoTitle = string
export type TodoStatus = boolean

export interface Todo {
  id: TodoId
  title: TodoTitle
  isCompleted: TodoStatus
}
