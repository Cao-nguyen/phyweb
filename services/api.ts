import { User } from '../types';
import { GOOGLE_SCRIPT_URL } from '../constants';

export const sheetApi = {
  joinUser: async (name: string, className: string): Promise<User> => {
    if (!GOOGLE_SCRIPT_URL) {
      throw new Error("Vui lòng cấu hình GOOGLE_SCRIPT_URL trong constants.ts");
    }

    // Bước 1: Kiểm tra xem user này đã tồn tại chưa để lấy lại ID cũ
    // Điều này giúp tránh tạo user mới và cho phép cập nhật lại điểm (ghi đè)
    try {
      const allUsersResponse = await fetch(GOOGLE_SCRIPT_URL);
      const allUsers: User[] = await allUsersResponse.json();
      
      const existingUser = allUsers.find(
        u => u.name.trim().toLowerCase() === name.trim().toLowerCase() && 
             u.className.trim().toLowerCase() === className.trim().toLowerCase()
      );

      if (existingUser) {
        console.log("User already exists, resuming session:", existingUser.id);
        return existingUser;
      }
    } catch (error) {
      console.warn("Could not check existing users, proceeding to create new one.", error);
    }

    // Bước 2: Nếu chưa tồn tại, tạo mới như bình thường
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