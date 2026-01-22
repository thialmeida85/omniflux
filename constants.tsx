
import React from 'react';
import { 
  MessageCircle, 
  Instagram, 
  MessageSquare, 
  Globe,
  Video
} from 'lucide-react';
import { SocialSource } from './types';

export const SOURCE_CONFIG: Record<SocialSource, { icon: React.ReactNode, color: string, label: string }> = {
  WHATSAPP: { 
    icon: <MessageCircle size={14} />, 
    color: 'bg-emerald-500',
    label: 'WhatsApp'
  },
  INSTAGRAM: { 
    icon: <Instagram size={14} />, 
    color: 'bg-pink-600',
    label: 'Instagram'
  },
  FACEBOOK: { 
    icon: <MessageSquare size={14} />, 
    color: 'bg-blue-600',
    label: 'Messenger'
  },
  TIKTOK: { 
    icon: <Video size={14} />, 
    color: 'bg-slate-900',
    label: 'TikTok'
  },
  WEBCHAT: { 
    icon: <Globe size={14} />, 
    color: 'bg-indigo-500',
    label: 'Webchat'
  }
};

export const CRM_STATUS_COLORS = {
  LEAD: 'bg-blue-100 text-blue-700 border-blue-200',
  NEGOTIATION: 'bg-amber-100 text-amber-700 border-amber-200',
  CLOSED: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  LOST: 'bg-slate-100 text-slate-700 border-slate-200',
};
