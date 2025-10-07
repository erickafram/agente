import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

export interface Settings {
  apiKey: string;
  apiProvider: 'openai' | 'anthropic' | 'together';
  model: string;
  temperature: number;
  maxTokens: number;
  systemPrompt: string;
  opacity: number;
  shortcut: string;
}

interface AppState {
  // Conversations
  conversations: Conversation[];
  currentConversationId: string | null;
  
  // Settings
  settings: Settings;
  
  // UI State
  isMinimized: boolean;
  showSettings: boolean;
  
  // Actions
  addConversation: (conversation: Conversation) => void;
  updateConversation: (id: string, conversation: Partial<Conversation>) => void;
  deleteConversation: (id: string) => void;
  setCurrentConversation: (id: string | null) => void;
  addMessage: (conversationId: string, message: Message) => void;
  updateSettings: (settings: Partial<Settings>) => void;
  setIsMinimized: (isMinimized: boolean) => void;
  setShowSettings: (show: boolean) => void;
}

const defaultSettings: Settings = {
  apiKey: '8f2666a67bee6b36fbc09d507c0b2e4e4059ae3c3a78672448eefaf248cd673b',
  apiProvider: 'together',
  model: 'meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo',
  temperature: 0.7,
  maxTokens: 2000,
  systemPrompt: 'Você é um assistente prestativo. Seja conciso e direto nas respostas.',
  opacity: 0.95,
  shortcut: 'CommandOrControl+Shift+A',
};

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      conversations: [],
      currentConversationId: null,
      settings: defaultSettings,
      isMinimized: false,
      showSettings: false,

      addConversation: (conversation) =>
        set((state) => ({
          conversations: [conversation, ...state.conversations],
          currentConversationId: conversation.id,
        })),

      updateConversation: (id, updates) =>
        set((state) => ({
          conversations: state.conversations.map((conv) =>
            conv.id === id ? { ...conv, ...updates, updatedAt: Date.now() } : conv
          ),
        })),

      deleteConversation: (id) =>
        set((state) => ({
          conversations: state.conversations.filter((conv) => conv.id !== id),
          currentConversationId:
            state.currentConversationId === id ? null : state.currentConversationId,
        })),

      setCurrentConversation: (id) =>
        set({ currentConversationId: id }),

      addMessage: (conversationId, message) =>
        set((state) => ({
          conversations: state.conversations.map((conv) =>
            conv.id === conversationId
              ? {
                  ...conv,
                  messages: [...conv.messages, message],
                  updatedAt: Date.now(),
                }
              : conv
          ),
        })),

      updateSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),

      setIsMinimized: (isMinimized) => set({ isMinimized }),
      setShowSettings: (show) => set({ showSettings: show }),
    }),
    {
      name: 'agente-ai-storage',
    }
  )
);


