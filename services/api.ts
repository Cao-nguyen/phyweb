import { User } from '../types';
import { GOOGLE_SCRIPT_URL } from '../constants';

export const sheetApi = {
  joinUser: async (name: string, className: string): Promise<User> => {
    if (!GOOGLE_SCRIPT_URL) {
      throw new Error("Vui lòng cấu hình GOOGLE_SCRIPT_URL trong constants.ts");
    }

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // Apps Script requires plain text or specific encoding tweaks
        body: JSON.stringify({ action: 'join', name, className }),
      });
      const data = await response.json();
      return data as User;
    } catch (error) {
      console.error("Error joining:", error);
      throw error;
    }
  },

  submitScore: async (userId: string, score: number): Promise<void> => {
    if (!GOOGLE_SCRIPT_URL) return;

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'submit', userId, score }),
      });
    } catch (error) {
      console.error("Error submitting:", error);
    }
  },

  getAllUsers: async (): Promise<User[]> => {
    if (!GOOGLE_SCRIPT_URL) return [];

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL);
      const data = await response.json();
      return data as User[];
    } catch (error) {
      console.error("Error fetching users:", error);
      return [];
    }
  }
};