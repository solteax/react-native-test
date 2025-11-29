import { AddTodo } from "@/features/todo/components/AddTodo";
import { Header } from "@/features/todo/components/Header";
import { TodoList } from "@/features/todo/components/TodoList";
import { useTodos } from "@/features/todo/hooks/useTodos";
import { COLORS } from "@/shared/constants/ui";
import React from "react";
import { StatusBar, StyleSheet, View } from "react-native";

export default function Index() {
  const { todos, onAddTodo, onDeleteTodo, onToggleTodo, onUpdateTodo } = useTodos();

  return (
    <View
      style={styles.container}
    >
      <StatusBar barStyle="dark-content" />
      <Header todos={todos} />
      <AddTodo onAddTodo={onAddTodo} />
      <TodoList 
        todos={todos} 
        onDeleteTodo={onDeleteTodo} 
        onToggleTodo={onToggleTodo} 
        onUpdateTodo={onUpdateTodo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.PRIMARY_BACKGROUND,
  },
});