
import React, { useState } from 'react';
import { 
  Eye, 
  MessageCircle, 
  Heart, 
  Share, 
  Play, 
  Instagram, 
  Facebook, 
  MoreVertical,
  Filter,
  BarChart3,
  TrendingUp,
  Bot,
  UserPlus,
  Video,
  ArrowRight
} from 'lucide-react';
import { Tenant } from '../types';

const SocialMonitorView: React.FC<{ tenant: Tenant }> = ({ tenant }) => {
  const [filter, setFilter] = useState('ALL');

  const MOCK_POSTS = [
    { id: 'p1', platform: 'INSTAGRAM', type: 'REEL', title: 'Novas CPUs 2025 chegando!', comments: 142, likes: 3400, sentiment: 'POSITIVE', thumbnail: 'https://picsum.photos/seed/p1/300/300' },
    { id: 'p2', platform: 'TIKTOK', type: 'VIDEO', title: 'Unboxing Acme Pro 4', comments: 89, likes: 1200, sentiment: 'POSITIVE', thumbnail: 'https://picsum.photos/seed/p2/300/300' },
    { id: 'p3', platform: 'FACEBOOK', type: 'POST', title: 'Comunicado sobre Garantia', comments: 12, likes: 45, sentiment: 'NEGATIVE', thumbnail: 'https://picsum.photos/seed/p3/300/300' },
  ];

  const MOCK_COMMENTS = [
    { id: 'c1', user: 'alice_tech', content: 'Qual o valor do SmartWatch? 😍', source: 'INSTAGRAM', time: '2m', isLead: false },
    { id: 'c2', user: 'marcos.dev', content: 'A entrega atrasou muito aqui no PR. 😡', source: 'FACEBOOK', time: '5m', isLead: true },
    { id: 'c3', user: 'tiktok_user_99', content: 'Faz um review da câmera?', source: 'TIKTOK', time: '12m', isLead: false },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Social Intelligence Monitor</h2>
          <p className="text-slate-500 mt-1">Escute sua audiência e capture leads qualificados de comentários em tempo real.</p>
        </div>
        <div className="flex gap-3">
           <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
             <Filter size={18} /> Canais Ativos
           </button>
           <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-2xl text-sm font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95">
             <BarChart3 size={18} /> Report de Social CRM
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-lg transition-all">
          <div className="flex items-center justify-between relative z-10">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Sentimento da Marca</p>
              <h4 className="text-2xl font-black text-slate-800">88% Positivo</h4>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl"><TrendingUp size={24} /></div>
          </div>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-emerald-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm group hover:shadow-lg transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Conversas Capturadas</p>
              <h4 className="text-2xl font-black text-slate-800">1.242 comentários</h4>
            </div>
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl"><MessageCircle size={24} /></div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm group hover:shadow-lg transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Alcance TikTok/IG</p>
              <h4 className="text-2xl font-black text-slate-800">45k Engajamentos</h4>
            </div>
            <div className="p-3 bg-pink-50 text-pink-600 rounded-2xl"><Heart size={24} /></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Lista de Conteúdo Monitorado */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800 flex items-center gap-2 text-lg">
              <Play size={20} className="text-indigo-600" /> Posts & Reels em Monitoramento
            </h3>
          </div>
          <div className="grid gap-4">
            {MOCK_POSTS.map(post => (
              <div key={post.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all group flex h-36">
                 <div className="w-36 bg-slate-900 flex items-center justify-center relative shrink-0 group-hover:scale-105 transition-transform">
                    <img src={post.thumbnail} className="absolute inset-0 w-full h-full object-cover opacity-60" />
                    <Play className="text-white relative z-10" fill="white" size={28} />
                 </div>
                 <div className="flex-1 p-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          {post.platform === 'INSTAGRAM' && <Instagram size={14} className="text-pink-600" />}
                          {post.platform === 'TIKTOK' && <Video size={14} className="text-black" />}
                          {post.platform === 'FACEBOOK' && <Facebook size={14} className="text-blue-600" />}
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{post.type}</span>
                        </div>
                        <button className="p-1.5 text-slate-300 hover:text-indigo-600 transition-colors bg-slate-50 rounded-lg"><MoreVertical size={16} /></button>
                      </div>
                      <h4 className="font-bold text-slate-700 text-sm line-clamp-1">{post.title}</h4>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
                        <MessageCircle size={14} className="text-indigo-500" /> {post.comments}
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
                        <Heart size={14} className="text-pink-500" /> {post.likes}
                      </div>
                      <div className={`ml-auto px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-tight ${
                        post.sentiment === 'POSITIVE' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 
                        post.sentiment === 'NEGATIVE' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-slate-50 text-slate-400'
                      }`}>
                        Sentimento: {post.sentiment}
                      </div>
                    </div>
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fila de Comentários / Leads Potenciais */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm flex flex-col h-[520px]">
           <header className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 rounded-t-3xl">
              <div>
                <h3 className="font-bold text-slate-800">Comentários Críticos</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Sincronizado via Webhook</p>
              </div>
              <span className="bg-indigo-600 text-white text-[10px] px-3 py-1 rounded-full font-black animate-pulse">
                9+ ALERTAS
              </span>
           </header>
           
           <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
              {MOCK_COMMENTS.map((c) => (
                <div key={c.id} className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:border-indigo-200 transition-all group relative">
                   <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center text-[10px] font-bold text-slate-500">
                          {c.user.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-800">@{c.user}</p>
                          <div className="flex items-center gap-1 text-[9px] font-bold text-slate-400 uppercase">
                            {c.source} • {c.time} ago
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        {c.isLead && <span className="bg-amber-100 text-amber-700 text-[8px] font-bold px-1.5 py-0.5 rounded-md flex items-center gap-1"><UserPlus size={10} /> CRM LEAD</span>}
                      </div>
                   </div>
                   <p className="text-sm text-slate-600 leading-relaxed italic border-l-4 border-slate-100 pl-4">
                     "{c.content}"
                   </p>
                   <div className="pt-4 flex gap-2">
                      <button className="flex-1 py-2 bg-indigo-600 text-white text-[10px] font-bold rounded-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-1.5 shadow-md shadow-indigo-100">
                        <Bot size={12} /> RESPONDER IA
                      </button>
                      <button className="px-4 py-2 bg-slate-50 text-slate-600 text-[10px] font-bold rounded-xl hover:bg-slate-100 transition-all flex items-center gap-1.5 border border-slate-100">
                        ABRIR CHAT <ArrowRight size={12} />
                      </button>
                   </div>
                </div>
              ))}
           </div>
           
           <footer className="p-4 border-t border-slate-100 bg-slate-50/30 rounded-b-3xl text-center">
             <button className="text-[10px] font-black text-indigo-500 uppercase tracking-widest hover:underline">
               Ver todos os 456 comentários
             </button>
           </footer>
        </div>
      </div>
    </div>
  );
};

export default SocialMonitorView;
