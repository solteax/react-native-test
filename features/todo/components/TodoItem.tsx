import { Todo, TodoId } from "@/features/todo/types/todo";
import { COLORS } from "@/shared/constants/ui";
import { Button } from "@/shared/ui/Button";
import { Checkbox } from "@/shared/ui/Checkbox";
import { TextWrapper } from "@/shared/ui/TextWrapper";
import React from "react";
import { StyleSheet, Vibration, View } from "react-native";

type TodoItemProps = {
  todo: Todo;
  onToggleTodo: (id: TodoId) => void;
  onOpenDeleteModal: (todoId: TodoId) => void
  onOpenEditModal: (todo: Todo) => void
};

export const TodoItem: React.FC<TodoItemProps> = ({todo, onOpenDeleteModal, onToggleTodo, onOpenEditModal}) => {
  const onPressDelete = () => {
    onOpenDeleteModal(todo.id);
    Vibration.vibrate(50);
  }
  const onPressEdit = () => {
    onOpenEditModal(todo);
  }
  return (
    <View style={styles.container}>
      <View style={styles.itemSide}>
        <Checkbox checked={todo.isCompleted} onCheck={() => onToggleTodo(todo.id)} />
        <TextWrapper style={{textDecorationLine: todo.isCompleted ? "line-through" : "none"}}>{todo.title}</TextWrapper>
      </View>
      <View style={styles.itemSide}>
        <Button icon="pencil" size="sm" onPress={onPressEdit} />
        <Button icon="trash" size="sm" variant="delete" onPress={onPressDelete} />
      </View>
    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    marginVertical: 8,
    backgroundColor: COLORS.SECONDARY_BACKGROUND
  },
  itemSide: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10
  }
});