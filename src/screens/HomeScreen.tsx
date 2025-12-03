import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getTodos, createTodo, updateTodo, deleteTodo, Todo } from '../services/api';
import Toast from 'react-native-toast-message';
import TodoItem from '../components/TodoItem';
import EditTaskModal from '../components/EditTaskModal';

const HomeScreen: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [newTitle, setNewTitle] = useState('');

  const fetchTodos = async () => {
    try {
      const todosResponse = await getTodos();
      setTodos(todosResponse);
    } catch (_) {
      Toast.show({ type: 'error', text1: 'Failed to fetch todos' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async () => {
    if (!newTodo.trim()) return;

    setAdding(true);
    try {
      const newTodoItem = await createTodo({ title: newTodo, completed: false });
      setTodos([newTodoItem, ...todos]);
      setNewTodo('');
      Toast.show({ type: 'success', text1: 'Task added' });
    } catch (_) {
      Toast.show({ type: 'error', text1: 'Failed to add task' });
    } finally {
      setAdding(false);
    }
  };

  const handleToggleTodo = async (id: number, currentStatus: boolean) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !currentStatus } : todo
    );
    setTodos(updatedTodos);

    try {
      await updateTodo(id, { completed: !currentStatus });
    } catch (_) {
      Toast.show({ type: 'error', text1: 'Failed to update task' });
      setTodos(todos);
    }
  };

  const handleDeleteTodo = (id: number) => {
    Alert.alert('Delete Task', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const previousTodos = [...todos];
          setTodos(todos.filter(todo => todo.id !== id));

          try {
            await deleteTodo(id);
            Toast.show({ type: 'success', text1: 'Task deleted' });
          } catch (_) {
            Toast.show({ type: 'error', text1: 'Failed to delete task' });
            setTodos(previousTodos);
          }
        },
      },
    ]);
  };

  const handleOpenEditModal = (item: Todo) => {
    setEditingTodo(item);
    setNewTitle(item.title);
    setModalVisible(true);
  };

  const handleSaveEdit = async () => {
    if (!editingTodo || !newTitle.trim()) return;

    try {
      const updatedTodo = await updateTodo(editingTodo.id, { title: newTitle });
      setTodos(prev => prev.map(todo =>
        todo.id === editingTodo.id ? updatedTodo : todo
      ));

      setModalVisible(false);
      setEditingTodo(null);
      setNewTitle('');
      Toast.show({ type: 'success', text1: 'Task updated' });
    } catch (_) {
      Toast.show({ type: 'error', text1: 'Failed to update task' });
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50 px-4 pt-4">
      <View className="flex-row mb-6 mt-2">
        <TextInput
          className="flex-1 bg-white border border-gray-300 rounded-l-xl px-4 py-3 text-gray-800 shadow-sm"
          placeholder="Add a new task..."
          value={newTodo}
          onChangeText={setNewTodo}
          onSubmitEditing={handleAddTodo}
        />
        <TouchableOpacity
          className="bg-indigo-600 px-6 justify-center rounded-r-xl shadow-sm active:bg-indigo-700"
          onPress={handleAddTodo}
          disabled={adding}
          activeOpacity={0.8}
        >
          {adding ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-bold text-lg">+</Text>
          )}
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onToggle={() => handleToggleTodo(item.id, item.completed)}
            onDelete={() => handleDeleteTodo(item.id)}
            onEdit={handleOpenEditModal}
          />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="items-center justify-center py-20">
            <View className="bg-indigo-100 rounded-full p-6 mb-4">
              <Ionicons name="checkmark-done" size={48} color="#4f46e5" />
            </View>
            <Text className="text-lg font-medium text-gray-700">You're all caught up!</Text>
            <Text className="text-gray-500 mt-1">Add a new task to get started</Text>
          </View>
        }
      />

      <EditTaskModal
        visible={isModalVisible}
        title={newTitle}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveEdit}
        onChangeTitle={setNewTitle}
      />
    </View>
  );
};

export default HomeScreen;
