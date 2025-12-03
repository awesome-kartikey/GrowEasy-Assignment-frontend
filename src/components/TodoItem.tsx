import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Todo } from '../services/api';

interface TodoItemProps {
  item: Todo;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: (item: Todo) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ item, onToggle, onDelete, onEdit }) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handleToggle = () => {
    scale.value = withSpring(0.95, {}, () => {
      scale.value = withSpring(1);
    });
    onToggle();
  };

  return (
    <Animated.View style={[animatedStyle]}>
      <View className="flex-row items-center justify-between bg-white p-4 rounded-xl mb-3 border border-gray-200 shadow-sm">
        <TouchableOpacity
          onPress={handleToggle}
          activeOpacity={0.7}
          className="flex-1 mr-2"
        >
          <Text className={`text-base font-medium ${item.completed ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
            {item.title}
          </Text>
        </TouchableOpacity>

        <View className="flex-row">
          <TouchableOpacity
            onPress={() => onEdit(item)}
            className="p-2"
            activeOpacity={0.7}
          >
            <Ionicons name="pencil" size={20} color="#3b82f6" />
          </TouchableOpacity>
          <TouchableOpacity
            onLongPress={onDelete}
            className="p-2 ml-2"
            activeOpacity={0.7}
          >
            {item.completed ? (
              <View className="bg-green-500 rounded-full w-6 h-6 items-center justify-center">
                <Text className="text-white font-bold">✓</Text>
              </View>
            ) : (
              <Ionicons name="trash-outline" size={20} color="red" />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
};

export default TodoItem;