import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';
import Toast from 'react-native-toast-message';

interface AuthContextType {
  userToken: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userToken, setUserToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadToken = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (token) {
          setUserToken(token);
        }
      } catch (e) {
        console.error('Failed to load token', e);
      } finally {
        setIsLoading(false);
      }
    };

    loadToken();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      // Create form data object - FastAPI OAuth2PasswordRequestForm expects 'username' and 'password'
      const formData = new URLSearchParams();
      formData.append('username', email); // FastAPI expects 'username' field, even if it's an email
      formData.append('password', password);

      const response = await api.post('/auth/login', formData.toString(), {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });

      const { access_token } = response.data;

      if (access_token) {
        await AsyncStorage.setItem('token', access_token);
        setUserToken(access_token);
        Toast.show({
          type: 'success',
          text1: 'Login Successful',
        });
      }
    } catch (error: any) {
      console.error(error);
      // Handle FastAPI validation errors (which return an array)
      let errorMessage = 'Something went wrong';

      if (error.response?.data?.detail) {
        if (Array.isArray(error.response.data.detail)) {
          // Extract the first error message from the array
          errorMessage = error.response.data.detail[0]?.msg || 'Validation error occurred';
        } else {
          errorMessage = error.response.data.detail;
        }
      }

      Toast.show({
        type: 'error',
        text1: 'Login Failed',
        text2: errorMessage,
      });
      throw error;
    }
  };

  const register = async (email: string, password: string) => {
    try {
      await api.post('/auth/register', { email, password });
      Toast.show({
        type: 'success',
        text1: 'Registration Successful',
        text2: 'Please login now',
      });
    } catch (error: any) {
      console.error(error);
      Toast.show({
        type: 'error',
        text1: 'Registration Failed',
        text2: error.response?.data?.detail || 'Something went wrong',
      });
      throw error;
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem('token');
      setUserToken(null);
      Toast.show({
        type: 'success',
        text1: 'Logged out',
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <AuthContext.Provider value={{ userToken, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
