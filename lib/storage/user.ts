import AsyncStorage from '@react-native-async-storage/async-storage';

const USER_KEY = 'user';

export interface UserData {
  name: string;
}

export const saveUser = async (data: UserData): Promise<void> => {
  try {
    await AsyncStorage.setItem(USER_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save user:', error);
    throw error;
  }
};

export const getUser = async (): Promise<UserData | null> => {
  try {
    const raw = await AsyncStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error('Failed to get user:', error);
    return null;
  }
};

export const clearUser = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(USER_KEY);
  } catch (error) {
    console.error('Failed to clear user:', error);
    throw error;
  }
};