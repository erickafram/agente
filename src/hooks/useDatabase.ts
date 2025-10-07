import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import {
  initDatabase,
  loadConversations,
  saveConversation,
  saveMessage,
  deleteConversationFromDB,
} from '../services/dbService';

export const useDatabase = () => {
  const { conversations, currentConversationId } = useStore();

  // Initialize database and load data on mount
  useEffect(() => {
    const init = async () => {
      await initDatabase();
      const savedConversations = await loadConversations();
      
      // Only load from DB if no conversations in store
      if (conversations.length === 0 && savedConversations.length > 0) {
        // You would need to add a method to load multiple conversations
        // For now, we'll just initialize the DB
        console.log('Loaded conversations from DB:', savedConversations);
      }
    };

    init().catch(console.error);
  }, []);

  // Save conversations to DB when they change
  useEffect(() => {
    const saveCurrentConversation = async () => {
      const current = conversations.find(c => c.id === currentConversationId);
      if (current) {
        await saveConversation({
          id: current.id,
          title: current.title,
          createdAt: current.createdAt,
          updatedAt: current.updatedAt,
        });

        // Save all messages
        for (const message of current.messages) {
          await saveMessage({
            id: message.id,
            conversationId: current.id,
            role: message.role,
            content: message.content,
            timestamp: message.timestamp,
          });
        }
      }
    };

    if (currentConversationId) {
      saveCurrentConversation().catch(console.error);
    }
  }, [conversations, currentConversationId]);

  return {
    initDatabase,
    loadConversations,
    saveConversation,
    saveMessage,
    deleteConversationFromDB,
  };
};


