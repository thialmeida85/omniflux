
export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  AGENT = 'AGENT'
}

export interface Tenant {
  id: string;
  name: string;
  plan: 'BASIC' | 'PRO' | 'ENTERPRISE';
  apiKey?: string;
}

export interface User {
  id: string;
  tenantId: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export type SocialSource = 'WHATSAPP' | 'INSTAGRAM' | 'FACEBOOK' | 'TIKTOK' | 'WEBCHAT';
export type InteractionType = 'DM' | 'COMMENT' | 'STORY_REPLY' | 'REEL_COMMENT';

export interface Tag {
  id: string;
  label: string;
  color: string;
  pipelineStageId?: string; // Vincula a tag a uma coluna do CRM
}

export interface Contact {
  id: string;
  tenantId: string;
  name: string;
  phone?: string;
  socialId?: string;
  email?: string;
  source: SocialSource;
  tags: string[];
  isInCRM: boolean;
  crmStatus?: 'LEAD' | 'NEGOTIATION' | 'CLOSED' | 'LOST';
  avatar?: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  content: string;
  timestamp: Date;
  isFromMe: boolean;
  interactionType: InteractionType;
  metadata?: {
    postId?: string;
    mediaUrl?: string;
    sentiment?: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  };
}

export interface ChatSession {
  id: string;
  contactId: string;
  tenantId: string;
  assignedTo?: string;
  isAIActive: boolean;
  status: 'OPEN' | 'PENDING' | 'CLOSED';
  lastMessage?: string;
  source: SocialSource;
  updatedAt: Date;
}
