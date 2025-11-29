import { getFormattedDate } from "@/shared/utils/date";
import { Todo } from "@/features/todo/types/todo";
import { COLORS } from "@/shared/constants/ui";
import { TextWrapper } from "@/shared/ui/TextWrapper";
import React from "react";
import { StyleSheet, View } from "react-native";

export const Header:React.FC<{todos: Todo[] | null}> = ({todos}) => {

  return <View style={styles.container}>
    <View style={styles.headerMainContent}>
      <TextWrapper variant="title">Todo App</TextWrapper>
      <TextWrapper variant="subtitle">{getFormattedDate(new Date())}</TextWrapper>
    </View>
    {todos && <TextWrapper>Completed: {todos.filter((todo) => todo.isCompleted).length} / {todos.length}</TextWrapper>}
  </View>
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 80,
    paddingBottom: 15,
    paddingHorizontal: 20,
    backgroundColor: COLORS.SECONDARY_BACKGROUND
  },
  headerMainContent: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    gap: 5
  }
});