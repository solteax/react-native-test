import { TodoTitle } from "@/features/todo/types/todo";
import { Button } from "@/shared/ui/Button";
import { TextInputWrapper } from "@/shared/ui/TextInputWrapper";
import React from "react";
import { Keyboard, StyleSheet, View } from "react-native";

type AddTodoProps = {
  onAddTodo: (title: TodoTitle) => void
}

export const AddTodo: React.FC<AddTodoProps> = ({onAddTodo}) => {
  const [text, setText] = React.useState("");
  const [inputError, setInputError] = React.useState(false);

  // TODO: Move logic to custom hook if it will grow
  const onPressAddTodo = () => {
    if (!text) {
      setInputError(true);
      return;
    }
    Keyboard.dismiss();
    onAddTodo(text);
    setText("");
  };

  React.useEffect(() => {
    if(inputError && text){
      setInputError(false);
    }
  }, [text]);

  return (
    <View style={styles.base}>
      <TextInputWrapper placeholder="Enter todo title" onChangeText={setText} value={text} isError={inputError} />
      <Button label="+" onPress={onPressAddTodo} disabled={inputError} size="lg" />
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    marginVertical: 20,
    paddingHorizontal: 10
  }
});