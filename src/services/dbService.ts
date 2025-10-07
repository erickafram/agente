import Database from '@tauri-apps/plugin-sql';

let db: Database | null = null;

export const initDatabase = async () => {
  if (db) return db;

  db = await Database.load('sqlite:agente.db');

  // Create tables if they don't exist
  await db.execute(`
    CREATE TABLE IF NOT EXISTS conversations (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY,
      conversation_id TEXT NOT NULL,
      role TEXT NOT NULL,
      content TEXT NOT NULL,
      timestamp INTEGER NOT NULL,
      FOREIGN KEY (conversation_id) REFERENCES conversations (id) ON DELETE CASCADE
    )
  `);

  await db.execute(`
    CREATE INDEX IF NOT EXISTS idx_messages_conversation 
    ON messages (conversation_id)
  `);

  return db;
};

export const saveConversation = async (conversation: {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
}) => {
  const database = await initDatabase();
  await database.execute(
    'INSERT OR REPLACE INTO conversations (id, title, created_at, updated_at) VALUES (?, ?, ?, ?)',
    [conversation.id, conversation.title, conversation.createdAt, conversation.updatedAt]
  );
};

export const saveMessage = async (message: {
  id: string;
  conversationId: string;
  role: string;
  content: string;
  timestamp: number;
}) => {
  const database = await initDatabase();
  await database.execute(
    'INSERT OR REPLACE INTO messages (id, conversation_id, role, content, timestamp) VALUES (?, ?, ?, ?, ?)',
    [message.id, message.conversationId, message.role, message.content, message.timestamp]
  );
};

export const loadConversations = async () => {
  const database = await initDatabase();
  const conversations = await database.select<Array<{
    id: string;
    title: string;
    created_at: number;
    updated_at: number;
  }>>('SELECT * FROM conversations ORDER BY updated_at DESC');

  const result = [];
  for (const conv of conversations) {
    const messages = await database.select<Array<{
      id: string;
      conversation_id: string;
      role: string;
      content: string;
      timestamp: number;
    }>>('SELECT * FROM messages WHERE conversation_id = ? ORDER BY timestamp ASC', [conv.id]);

    result.push({
      id: conv.id,
      title: conv.title,
      createdAt: conv.created_at,
      updatedAt: conv.updated_at,
      messages: messages.map(m => ({
        id: m.id,
        role: m.role as 'user' | 'assistant',
        content: m.content,
        timestamp: m.timestamp,
      })),
    });
  }

  return result;
};

export const deleteConversationFromDB = async (id: string) => {
  const database = await initDatabase();
  await database.execute('DELETE FROM conversations WHERE id = ?', [id]);
  await database.execute('DELETE FROM messages WHERE conversation_id = ?', [id]);
};

export const clearAllData = async () => {
  const database = await initDatabase();
  await database.execute('DELETE FROM messages');
  await database.execute('DELETE FROM conversations');
};


