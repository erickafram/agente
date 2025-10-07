import { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Plus, Trash2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { createAIService } from '../services/aiService';
import MessageBubble from './MessageBubble';
import { nanoid } from 'nanoid';

export default function ChatWindow() {
  const {
    conversations,
    currentConversationId,
    settings,
    addConversation,
    addMessage,
    setCurrentConversation,
    deleteConversation,
  } = useStore();

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const currentConversation = conversations.find((c) => c.id === currentConversationId);

  useEffect(() => {
    scrollToBottom();
  }, [currentConversation?.messages, streamingContent]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const createNewConversation = () => {
    const newConv = {
      id: nanoid(),
      title: 'Nova Conversa',
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    addConversation(newConv);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    if (!settings.apiKey) {
      alert('Configure sua API key nas configurações!');
      return;
    }

    let conversationId = currentConversationId;

    // Create new conversation if none exists
    if (!conversationId) {
      const newConv = {
        id: nanoid(),
        title: input.slice(0, 30) + (input.length > 30 ? '...' : ''),
        messages: [],
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      addConversation(newConv);
      conversationId = newConv.id;
    }

    const userMessage = {
      id: nanoid(),
      role: 'user' as const,
      content: input,
      timestamp: Date.now(),
    };

    addMessage(conversationId, userMessage);
    setInput('');
    setIsLoading(true);
    setStreamingContent('');

    try {
      const aiService = createAIService(settings.apiKey, settings.apiProvider);
      
      const conversation = conversations.find((c) => c.id === conversationId);
      const messages = [
        { role: 'system' as const, content: settings.systemPrompt },
        ...(conversation?.messages || []).map((m) => ({
          role: m.role,
          content: m.content,
        })),
        { role: 'user' as const, content: input },
      ];

      const response = await aiService.sendMessage(messages, {
        model: settings.model,
        temperature: settings.temperature,
        maxTokens: settings.maxTokens,
        onStream: (chunk) => {
          setStreamingContent((prev) => prev + chunk);
        },
      });

      const assistantMessage = {
        id: nanoid(),
        role: 'assistant' as const,
        content: response,
        timestamp: Date.now(),
      };

      addMessage(conversationId!, assistantMessage);
      setStreamingContent('');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Erro ao enviar mensagem: ' + (error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Conversation list */}
      <div className="h-16 bg-gray-800 border-b border-gray-700 flex items-center px-4 space-x-2 overflow-x-auto">
        <button
          onClick={createNewConversation}
          className="flex-shrink-0 p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          title="Nova conversa"
        >
          <Plus className="w-4 h-4" />
        </button>
        
        {conversations.map((conv) => (
          <div
            key={conv.id}
            className={`flex-shrink-0 flex items-center space-x-2 px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
              conv.id === currentConversationId
                ? 'bg-blue-600'
                : 'bg-gray-700 hover:bg-gray-600'
            }`}
          >
            <span
              onClick={() => setCurrentConversation(conv.id)}
              className="text-xs max-w-24 truncate"
            >
              {conv.title}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteConversation(conv.id);
              }}
              className="p-0.5 hover:bg-red-600 rounded transition-colors"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {currentConversation?.messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        
        {streamingContent && (
          <MessageBubble
            message={{
              id: 'streaming',
              role: 'assistant',
              content: streamingContent,
              timestamp: Date.now(),
            }}
          />
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-gray-800 border-t border-gray-700">
        <div className="flex items-end space-x-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Digite sua pergunta..."
            className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 max-h-32"
            rows={2}
            disabled={isLoading}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg transition-colors"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}


