import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Message {
  id: string;
  type: 'agent' | 'user';
  content: string;
  sources?: Array<{ title: string; section: string }>;
  timestamp: Date;
}

export interface Task {
  id: string;
  title: string;
  status: 'completed' | 'in-progress' | 'pending';
  category: string;
}

export const DEFAULT_TASKS: Task[] = [
  { id: 'def-1', title: 'Complete Initial Setup', category: 'General', status: 'pending' },
  { id: 'def-2', title: 'Connect GitHub Profile', category: 'General', status: 'pending' },
  { id: 'def-3', title: 'Review Team Documentation', category: 'General', status: 'pending' },
  { id: 'def-4', title: 'Say Hello in AI Assistant', category: 'General', status: 'pending' },
];

export interface PersonaData {
  role: string;
  stack: string;
  level: string;
}

export interface User {
  id?: string;
  name: string;
  email: string;
  github: string;
}

interface AppState {
  user: User | null;
  persona: PersonaData;
  healthScore: number;
  userMessages: Record<string, Message[]>; // Keyed by email
  userTasks: Record<string, Task[]>; // Keyed by email
  showSkillGap: boolean;
  setUser: (user: User | null) => void;
  setPersona: (persona: Partial<PersonaData>) => void;
  setHealthScore: (score: number) => void;
  addMessage: (message: Message) => void;
  setMessages: (messages: Message[]) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  setTasks: (tasks: Task[]) => void;
  setShowSkillGap: (show: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      persona: {
        role: 'Unknown',
        stack: 'Unknown',
        level: 'Unknown',
      },
      healthScore: 0,
      userMessages: {},
      userTasks: {},
      showSkillGap: false,
      setUser: (user) => set({ user }),
      setPersona: (persona) => set((state) => ({ persona: { ...state.persona, ...persona } })),
      setHealthScore: (score) => set({ healthScore: score }),
      addMessage: (message) => set((state) => {
        const email = state.user?.email || 'anonymous';
        return {
          userMessages: {
            ...state.userMessages,
            [email]: [...(state.userMessages[email] || []), message]
          }
        };
      }),
      setMessages: (messages) => set((state) => {
        const email = state.user?.email || 'anonymous';
        return {
          userMessages: {
            ...state.userMessages,
            [email]: messages
          }
        };
      }),
      updateTask: (id, updates) => set((state) => {
        const email = state.user?.email || 'anonymous';
        let tasks = state.userTasks[email];
        
        // If no user-specific tasks exist, start with DEFAULT_TASKS
        if (!tasks || tasks.length === 0) {
          tasks = [...DEFAULT_TASKS];
        }

        return {
          userTasks: {
            ...state.userTasks,
            [email]: tasks.map((task) => (task.id === id ? { ...task, ...updates } : task))
          }
        };
      }),
      setTasks: (tasks) => set((state) => {
        const email = state.user?.email || 'anonymous';
        return {
          userTasks: {
            ...state.userTasks,
            [email]: tasks
          }
        };
      }),
      setShowSkillGap: (show) => set({ showSkillGap: show }),
    }),
    {
      name: 'novabyte-onboarding-v2',
    }
  )
);

// Derived state helpers for easy access
export const useMessages = () => {
  const user = useAppStore((state) => state.user);
  const userMessages = useAppStore((state) => state.userMessages);
  return userMessages[user?.email || 'anonymous'] || [];
};

export const useTasks = () => {
  const user = useAppStore((state) => state.user);
  const userTasks = useAppStore((state) => state.userTasks);
  const tasks = userTasks[user?.email || 'anonymous'];
  return (tasks && tasks.length > 0) ? tasks : DEFAULT_TASKS;
};

