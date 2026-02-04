import { User } from '../types';

type Listener = (users: User[]) => void;

class MockSocketService {
  private users: User[] = [];
  private listeners: Listener[] = [];
  private static instance: MockSocketService;

  private constructor() {
    // Initial dummy data for the leaderboard to look populated
    this.users = [
      { id: 'dummy1', name: 'Nguyễn Văn A', className: '12A1', status: 'finished', score: 9, joinedAt: Date.now() - 100000, submittedAt: Date.now() - 50000 },
      { id: 'dummy2', name: 'Trần Thị B', className: '12A2', status: 'taking_quiz', joinedAt: Date.now() - 20000 },
    ];
  }

  public static getInstance(): MockSocketService {
    if (!MockSocketService.instance) {
      MockSocketService.instance = new MockSocketService();
    }
    return MockSocketService.instance;
  }

  // --- Client Actions ---

  public joinUser(name: string, className: string): User {
    const newUser: User = {
      id: Date.now().toString(),
      name,
      className,
      status: 'taking_quiz',
      joinedAt: Date.now(),
    };
    this.users.push(newUser);
    this.notify();
    return newUser;
  }

  public submitScore(userId: string, score: number) {
    const userIndex = this.users.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
      this.users[userIndex].status = 'finished';
      this.users[userIndex].score = score;
      this.users[userIndex].submittedAt = Date.now();
      this.notify();
    }
  }

  // --- Admin/Listener Methods ---

  public subscribe(callback: Listener): () => void {
    this.listeners.push(callback);
    // Immediately invoke with current state
    callback([...this.users]);
    
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  private notify() {
    const usersCopy = [...this.users];
    this.listeners.forEach(listener => listener(usersCopy));
  }
  
  public getAllUsers(): User[] {
    return [...this.users];
  }
}

export const mockSocket = MockSocketService.getInstance();