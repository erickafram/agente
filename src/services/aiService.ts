import OpenAI from 'openai';

export interface AIMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export class AIService {
  private client: OpenAI | null = null;
  private provider: 'openai' | 'anthropic' | 'together';
  
  constructor(apiKey: string, provider: 'openai' | 'anthropic' | 'together' = 'openai') {
    this.provider = provider;
    
    if (apiKey) {
      if (provider === 'together') {
        // Together AI usa a mesma interface do OpenAI
        this.client = new OpenAI({
          apiKey,
          baseURL: 'https://api.together.xyz/v1',
          dangerouslyAllowBrowser: true,
        });
      } else if (provider === 'openai') {
        this.client = new OpenAI({
          apiKey,
          dangerouslyAllowBrowser: true,
        });
      }
      // Anthropic poderia ser adicionado aqui com SDK específico
    }
  }

  async sendMessage(
    messages: AIMessage[],
    options: {
      model?: string;
      temperature?: number;
      maxTokens?: number;
      onStream?: (chunk: string) => void;
    } = {}
  ): Promise<string> {
    if (!this.client) {
      throw new Error('API key não configurada');
    }

    const {
      model = 'gpt-4o-mini',
      temperature = 0.7,
      maxTokens = 2000,
      onStream,
    } = options;

    if (onStream) {
      // Streaming response
      const stream = await this.client.chat.completions.create({
        model,
        messages: messages as any,
        temperature,
        max_tokens: maxTokens,
        stream: true,
      });

      let fullResponse = '';
      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        fullResponse += content;
        onStream(content);
      }
      return fullResponse;
    } else {
      // Non-streaming response
      const response = await this.client.chat.completions.create({
        model,
        messages: messages as any,
        temperature,
        max_tokens: maxTokens,
      });

      return response.choices[0]?.message?.content || '';
    }
  }
}

export const createAIService = (apiKey: string, provider: 'openai' | 'anthropic' | 'together' = 'openai') => {
  return new AIService(apiKey, provider);
};


