import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const ProfileScreen = () => {
  const { logout } = useAuth();
  const [user, setUser] = useState<{ email: string; id?: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/profile/'); // Changed from /users/me to /profile/
        setUser(response.data);
      } catch (error) {
        console.error('Failed to fetch profile', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50 items-center pt-12 px-6">
      <View className="w-24 h-24 bg-blue-100 rounded-full items-center justify-center mb-6 shadow-sm">
        <Text className="text-4xl text-blue-600 font-bold">
          {user?.email?.charAt(0).toUpperCase() || 'U'}
        </Text>
      </View>
      
      <Text className="text-2xl font-bold text-gray-900 mb-1">
        {user?.email?.split('@')[0] || 'User'}
      </Text>
      <Text className="text-gray-500 mb-10">{user?.email || 'No email found'}</Text>

      <View className="w-full bg-white rounded-2xl p-4 shadow-sm mb-6">
        <View className="flex-row justify-between py-3 border-b border-gray-100">
          <Text className="text-gray-600">Account Status</Text>
          <Text className="text-green-600 font-medium">Active</Text>
        </View>
        <View className="flex-row justify-between py-3">
          <Text className="text-gray-600">Member Since</Text>
          <Text className="text-gray-800 font-medium">2023</Text>
        </View>
      </View>

      <TouchableOpacity
        className="w-full bg-red-50 border border-red-100 rounded-xl py-4 active:bg-red-100"
        onPress={logout}
      >
        <Text className="text-red-600 text-center font-bold text-lg">Log Out</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;
