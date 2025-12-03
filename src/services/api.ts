import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://10.0.2.2:8000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  user_id: number;
}

export interface User {
  id: number;
  email: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
}

export const getTodos = async (): Promise<Todo[]> => {
  const response = await api.get('/todos/');
  return response.data;
};

export const createTodo = async (todo: { title: string; completed: boolean }): Promise<Todo> => {
  const response = await api.post('/todos/', todo);
  return response.data;
};

export const updateTodo = async (
  id: number,
  data: { title?: string; completed?: boolean },
): Promise<Todo> => {
  const response = await api.patch(`/todos/${id}`, data);
  return response.data;
};

export const deleteTodo = async (id: number): Promise<void> => {
  await api.delete(`/todos/${id}`);
};

export const getProfile = async (): Promise<User> => {
  const response = await api.get('/profile/');
  return response.data;
};

export const login = async (email: string, password: string): Promise<AuthResponse> => {
  const formData = new URLSearchParams();
  formData.append('username', email);
  formData.append('password', password);

  const response = await api.post('/auth/login', formData.toString(), {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
  });
  return response.data;
};

export const register = async (email: string, password: string): Promise<AuthResponse> => {
  const response = await api.post('/auth/register', { email, password });
  return response.data;
};

export default api;
