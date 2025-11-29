import React from "react"
import { Todo, TodoId } from "../types/todo"

export const useTodoModals = (
  onDeleteTodo: (id: TodoId) => void,
  onUpdateTodo: (id: TodoId, title: string) => void
) => {
  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false)
  const [updatingTodo, setUpdatingTodo] = React.useState<Todo | null>(null)
  const [deletingTodoId, setDeletingTodoId] = React.useState<TodoId | null>(null)
  const onOpenEditModal = (todo: Todo) => {
    setIsEditModalOpen(true)
    setUpdatingTodo(todo)
  }
  const onEditModalSave = (id: TodoId, title: string) => {
    setIsEditModalOpen(false)
    onUpdateTodo(id, title)
  }
  const onOpenDeleteModal = (todoId: TodoId) => {
    setDeletingTodoId(todoId)
    setIsDeleteModalOpen(true)
  }
  const onDelete = (id: TodoId) => {
    setIsDeleteModalOpen(false)
    onDeleteTodo(id)
  }

  const closeModals = () => {
    setIsEditModalOpen(false)
    setIsDeleteModalOpen(false)
    setUpdatingTodo(null)
    setDeletingTodoId(null)
  }

  return {
    isEditModalOpen,
    isDeleteModalOpen,
    updatingTodo,
    deletingTodoId,
    onOpenEditModal,
    onOpenDeleteModal,
    onEditModalSave,
    onDelete,
    closeModals,
  }
}
