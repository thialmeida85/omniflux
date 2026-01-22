
import React, { useState } from 'react';
import { 
  Plus, 
  MoreHorizontal, 
  Filter, 
  Users,
  MessageCircle,
  Clock,
  Instagram,
  Video
} from 'lucide-react';
import { Tenant, SocialSource } from '../types';

interface LeadCard {
  id: string;
  name: string;
  value: string;
  lastContact: string;
  source: SocialSource;
  tags: string[];
}

const INITIAL_CARDS: Record<string, LeadCard[]> = {
  'leads': [
    { id: '1', name: 'Marina Souza', value: 'R$ 2.500', lastContact: '2h ago', source: 'WHATSAPP', tags: ['Verão25'] },
    { id: '2', name: 'Pedro TikToker', value: 'R$ 8.900', lastContact: '5h ago', source: 'TIKTOK', tags: ['Inbound'] },
  ],
  'negociacao': [
    { id: '3', name: 'João Silva', value: 'R$ 45.000', lastContact: '1d ago', source: 'WHATSAPP', tags: ['VIP', 'Enterprise'] },
  ],
  'proposta': [
    { id: '4', name: 'ana.oliveira', value: 'R$ 12.000', lastContact: '30m ago', source: 'INSTAGRAM', tags: ['Parceria'] },
  ],
  'fechado': [
    { id: '5', name: 'Bento Restaurante', value: 'R$ 3.200', lastContact: '3d ago', source: 'FACEBOOK', tags: ['Indicação'] },
  ]
};

const SOURCE_ICONS: Record<SocialSource, React.ReactNode> = {
  WHATSAPP: <MessageCircle size={12} className="text-emerald-500" />,
  INSTAGRAM: <Instagram size={12} className="text-pink-500" />,
  FACEBOOK: <MessageCircle size={12} className="text-blue-500" />,
  TIKTOK: <Video size={12} className="text-slate-800" />,
  WEBCHAT: <Clock size={12} className="text-indigo-500" />,
};

const CRMView: React.FC<{ tenant: Tenant }> = ({ tenant }) => {
  const [columns] = useState([
    { id: 'leads', title: 'Novos Leads', color: 'bg-indigo-500' },
    { id: 'negociacao', title: 'Em Qualificação', color: 'bg-amber-500' },
    { id: 'proposta', title: 'Proposta Enviada', color: 'bg-blue-500' },
    { id: 'fechado', title: 'Contrato Fechado', color: 'bg-emerald-500' },
  ]);

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Funil Comercial</h2>
          <p className="text-slate-500">Gestão omnichannel integrada ao CRM visual.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50">
            <Filter size={18} /> Filtrar por Fonte
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 shadow-lg transition-all active:scale-95">
            <Plus size={18} /> Novo Negócio
          </button>
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide min-h-[600px]">
        {columns.map(column => (
          <div key={column.id} className="w-80 shrink-0">
            <div className="flex items-center justify-between mb-4 px-2">
              <div className="flex items-center gap-2">
                <div className={`w-2.5 h-6 ${column.color} rounded-full`}></div>
                <h3 className="font-bold text-slate-700 text-sm">{column.title}</h3>
                <span className="bg-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {INITIAL_CARDS[column.id]?.length || 0}
                </span>
              </div>
              <button className="text-slate-400 hover:text-slate-600"><Plus size={18} /></button>
            </div>

            <div className="space-y-4">
              {INITIAL_CARDS[column.id]?.map(card => (
                <div 
                  key={card.id} 
                  className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all cursor-grab active:cursor-grabbing border-b-4 border-b-slate-100 group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 text-[10px] font-bold border border-slate-200">
                        {card.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-slate-700 text-xs">{card.name}</p>
                        <div className="flex items-center gap-1">
                          {SOURCE_ICONS[card.source]}
                          <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">{card.source}</span>
                        </div>
                      </div>
                    </div>
                    <button className="text-slate-300 hover:text-slate-500"><MoreHorizontal size={16} /></button>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-base font-extrabold text-indigo-600">{card.value}</span>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {card.tags.map(tag => (
                      <span key={tag} className="px-1.5 py-0.5 bg-slate-50 border border-slate-100 text-slate-500 text-[8px] font-bold rounded uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[9px] text-slate-400 font-bold">
                      <Clock size={10} /> {card.lastContact}
                    </div>
                    <img src="https://picsum.photos/id/64/40/40" className="w-5 h-5 rounded-lg border border-white shadow-sm" alt="Agent" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CRMView;
