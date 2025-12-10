export enum BotType {
  RESTAURANT = 'restaurant',
  HEALTH = 'health',
  TRAVEL = 'travel'
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface ChatSession {
  botType: BotType;
  messages: Message[];
}

export interface BotConfig {
  id: BotType;
  name: string;
  description: string;
  icon: string; // Icon name reference
  systemPrompt: string;
  themeColor: string;
}