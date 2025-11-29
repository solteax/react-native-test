import { Todo, TodoId, TodoTitle } from "@/features/todo/types/todo";
import React from "react";
import { ActivityIndicator, FlatList, View } from "react-native";
import { useTodoModals } from "../hooks/useTodoModals";
import { DeleteTodoModal } from "../modals/DeleteTodoModal";
import { EditTodoModal } from "../modals/EditTodoModal";
import { TodoItem } from "./TodoItem";

type TodoListProps = {
  todos: Todo[] | null,
  onDeleteTodo: (id: TodoId) => void
  onToggleTodo: (id: TodoId) => void
  onUpdateTodo: (id: TodoId, title: TodoTitle) => void
}

export const TodoList:React.FC<TodoListProps> = ({todos, onDeleteTodo, onToggleTodo, onUpdateTodo}) => {
  const {
    isEditModalOpen,
    isDeleteModalOpen,
    updatingTodo,
    deletingTodoId,
    onOpenEditModal,
    onOpenDeleteModal,
    onEditModalSave,
    onDelete,
    closeModals
  } = useTodoModals(onDeleteTodo, onUpdateTodo)

  if (todos === null) {
    return <ActivityIndicator />
  }
  
  return (
    <View>
      <FlatList data={todos} keyExtractor={(todo) => todo.id.toString()} renderItem={({item}) => 
        <TodoItem todo={item} onOpenDeleteModal={onOpenDeleteModal} onToggleTodo={onToggleTodo} onOpenEditModal={onOpenEditModal} />
      } />
      <EditTodoModal isOpen={isEditModalOpen} onClose={closeModals} onUpdate={onEditModalSave} updatingTodo={updatingTodo} />
      <DeleteTodoModal isOpen={isDeleteModalOpen} onClose={closeModals} onDelete={onDelete} todoId={deletingTodoId} />
    </View>
  )
};