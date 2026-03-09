import { create } from 'zustand';
import { Message } from '../domain/chat.types';

interface ChatState {
  messages: Message[];
  loading: boolean;
  addMessage: (msg: Message) => void;
  setLoading: (l: boolean) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  loading: false,
  addMessage: (m) => set((s) => ({ messages: [...s.messages, m] })),
  setLoading: (l) => set({ loading: l })
}));
