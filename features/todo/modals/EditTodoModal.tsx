import { Todo, TodoId } from "@/features/todo/types/todo";
import { Button } from "@/shared/ui/Button";
import { ModalWrapper } from "@/shared/ui/ModalWrapper";
import { TextInputWrapper } from "@/shared/ui/TextInputWrapper";
import { TextWrapper } from "@/shared/ui/TextWrapper";
import React from "react";
import { StyleSheet, View } from "react-native";

type EditTodoModalProps = {
  isOpen: boolean,
  onClose: () => void, 
  onUpdate: (id: TodoId, title: string) => void, 
  updatingTodo: Todo | null
};

export const EditTodoModal: React.FC<EditTodoModalProps> = ({isOpen, onClose, onUpdate, updatingTodo}) => {
  const [title, setTitle] = React.useState(updatingTodo?.title);
  const [inputError, setInputError] = React.useState(false);

  const onPressSave = () => {
    if (!title || !updatingTodo) {
      setInputError(true);
      return;
    }
    onUpdate(updatingTodo.id, title);
    onClose();
  };

  
  React.useEffect(() => {
    if (inputError && title) {
      setInputError(false);
    }
  }, [title]);

  React.useEffect(() => {
    setTitle(updatingTodo?.title ?? "");
  }, [updatingTodo]);

  // React.useEffect(() => {
  //   if (updatingTodo) {
  //     setTitle(updatingTodo.title);
  //   }
  // }, [updatingTodo]);

  // React.useEffect(()=>{
  //   setTitle(updatingTodo?.title);
  // }, [isOpen])

  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose}>
      <View style={styles.contentContainer}>
        <TextWrapper variant="title">Edit Todo</TextWrapper>
        <View style={styles.inputContainer}>
          <TextInputWrapper value={title} onChangeText={setTitle} isError={inputError} placeholder="Enter new todo title" />
        </View>
        <View style={styles.buttonContainer}>
          <Button label="Cancel" onPress={onClose} variant="secondary"  />
          <Button label="Save" onPress={onPressSave} disabled={inputError} />
        </View>
      </View>
    </ModalWrapper>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    gap: 20
  },
  inputContainer: {
    minHeight: 60
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 15
  }
});
