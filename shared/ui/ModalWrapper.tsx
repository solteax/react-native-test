import { COLORS } from "@/shared/constants/ui";
import React from "react";
import { Modal, StyleSheet, TouchableWithoutFeedback, View } from "react-native";

type ModalWrapperProps = {
  isOpen: boolean,
  onClose: () => void, 
  children: React.ReactNode
};

export const ModalWrapper: React.FC<ModalWrapperProps> = ({isOpen, onClose, children}) => {
  return (
    <Modal visible={isOpen} animationType="fade" transparent={true} onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backgroundContainer}>
          <TouchableWithoutFeedback onPress={(e) => {e.stopPropagation()}}>
            <View style={styles.content}>
              {children}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backgroundContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)"
  },
  content: {
    padding: 20,
    borderRadius: 10,
    width: "90%",
    backgroundColor: COLORS.PRIMARY_BACKGROUND
  }
});
