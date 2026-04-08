import AsyncStorage from '@react-native-async-storage/async-storage';

const REMINDERS_KEY = 'reminders';

export interface ReminderData {
  time: string;   // stored as ISO string
  days: string[]; // e.g. ['SU', 'M', 'T']
}

export const saveReminders = async (data: ReminderData): Promise<void> => {
  await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(data));
};

export const getReminders = async (): Promise<ReminderData | null> => {
  const raw = await AsyncStorage.getItem(REMINDERS_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const clearReminders = async (): Promise<void> => {
  await AsyncStorage.removeItem(REMINDERS_KEY);
};