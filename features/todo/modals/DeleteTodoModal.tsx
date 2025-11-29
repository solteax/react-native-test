import { TodoId } from "@/features/todo/types/todo";
import { Button } from "@/shared/ui/Button";
import { ModalWrapper } from "@/shared/ui/ModalWrapper";
import { TextWrapper } from "@/shared/ui/TextWrapper";
import { StyleSheet, View } from "react-native";


type DeleteTodoModalProps = {
  isOpen: boolean, 
  onClose: () => void, 
  onDelete: (id: TodoId) => void, 
  todoId: TodoId | null
}
export const DeleteTodoModal: React.FC<DeleteTodoModalProps> = ({isOpen, onClose, onDelete, todoId}) => {
  const onPressDelete = () => {
    if (!todoId) return;
    onDelete(todoId);
    onClose();
  };
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose}>
      <View style={styles.contentContainer}>
        <TextWrapper variant="title">Delete Todo</TextWrapper>
        <View style={styles.textContainer}>
          <TextWrapper variant="subtitle">Are you sure you want to delete this todo?</TextWrapper>
        </View>
        <View style={styles.buttonContainer}>
          <Button label="Cancel" onPress={onClose} variant="secondary" />
          <Button label="Delete" onPress={onPressDelete} variant="delete" />
        </View>
      </View>
    </ModalWrapper>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    gap: 20
  },
  textContainer: {
    minHeight: 60
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 15,
    marginTop: 20
  }
});
