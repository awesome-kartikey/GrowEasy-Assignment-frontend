import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal } from 'react-native';

interface EditTaskModalProps {
  visible: boolean;
  title: string;
  onClose: () => void;
  onSave: () => void;
  onChangeTitle: (title: string) => void;
}

const EditTaskModal: React.FC<EditTaskModalProps> = ({
  visible,
  title,
  onClose,
  onSave,
  onChangeTitle,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-center items-center bg-black/50 px-4">
        <View className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg">
          <Text className="text-xl font-bold text-gray-800 mb-4">Edit Task</Text>

          <TextInput
            className="border border-gray-300 rounded-lg p-3 text-base mb-6"
            value={title}
            onChangeText={onChangeTitle}
            autoFocus={true}
            placeholder="Task title"
          />

          <View className="flex-row justify-end space-x-3">
            <TouchableOpacity
              onPress={onClose}
              className="bg-gray-200 px-5 py-2 rounded-lg"
              activeOpacity={0.8}
            >
              <Text className="text-gray-700 font-medium">Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={onSave}
              className="bg-indigo-600 px-5 py-2 rounded-lg"
              activeOpacity={0.8}
            >
              <Text className="text-white font-medium">Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default EditTaskModal;