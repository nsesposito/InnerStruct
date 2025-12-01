export interface User {
  id: string;
  username: string;
  status: 'online' | 'offline' | 'busy';
  bio?: string;
  isAi?: boolean; // To distinguish real users from the System AI
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: number;
}

export interface ChatSession {
  userId: string; // The ID of the user you are chatting with
  messages: Message[];
  draft: string;
}

export enum AppView {
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  DIRECTORY = 'DIRECTORY',
  CHAT = 'CHAT',
  SETTINGS = 'SETTINGS'
}