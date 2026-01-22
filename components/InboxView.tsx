
import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Send, 
  MoreVertical, 
  Bot, 
  Phone, 
  Paperclip,
  CheckCircle,
  Hash,
  Instagram,
  Globe,
  MessageSquare,
  UserCheck,
  Tag as TagIcon,
  ChevronRight,
  Filter,
  UserPlus
} from 'lucide-react';
import { Tenant, User, ChatSession, Message, Contact, SocialSource } from '../types';
import { geminiService } from '../geminiService';
import { SOURCE_CONFIG, CRM_STATUS_COLORS } from '../constants';

const MOCK_CONTACTS: Record<string, Contact> = {
  'ct1': { id: 'ct1', tenantId: 't1', name: 'João Silva', source: 'WHATSAPP', phone: '+55 11 99999-0001', tags: ['VIP', 'Lead Quente'], isInCRM: true, crmStatus: 'NEGOTIATION' },
  'ct2': { id: 'ct2', tenantId: 't1', name: 'marina.design', source: 'INSTAGRAM', tags: ['Novo Inbound'], isInCRM: false },
  'ct3': { id: 'ct3', tenantId: 't1', name: 'Pedro TikToker', source: 'TIKTOK', tags: ['Engajado'], isInCRM: true, crmStatus: 'LEAD' },
  'ct4': { id: 'ct4', tenantId: 't1', name: 'Suporte Acme', source: 'FACEBOOK', tags: ['Pós-Venda'], isInCRM: true, crmStatus: 'CLOSED' },
};

const INITIAL_MESSAGES: Message[] = [
  { id: 'm1', chatId: 'c1', senderId: 'ct1', content: 'Olá, gostaria de saber os preços do plano enterprise', timestamp: new Date(Date.now() - 3600000), isFromMe: false, interactionType: 'DM' },
  { id: 'm2', chatId: 'c1', senderId: 'AI', content: 'Olá João! Nosso plano Enterprise é customizado para suas necessidades. Posso te passar para um consultor?', timestamp: new Date(Date.now() - 3500000), isFromMe: true, interactionType: 'DM' },
];

const InboxView: React.FC<{ tenant: Tenant, user: User }> = ({ tenant, user }) => {
  const [selectedChat, setSelectedChat] = useState<ChatSession | null>(null);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isAIEnabled, setIsAIEnabled] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const activeContact = selectedChat ? MOCK_CONTACTS[selectedChat.contactId] : null;

  const handleSendMessage = async () => {
    if (!input.trim() || !selectedChat) return;

    const newUserMessage: Message = {
      id: Date.now().toString(),
      chatId: selectedChat.id,
      senderId: user.id,
      content: input,
      timestamp: new Date(),
      isFromMe: true,
      interactionType: 'DM'
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInput('');

    if (isAIEnabled) {
      setIsTyping(true);
      const history = messages.slice(-5).map(m => ({ 
        role: m.isFromMe ? 'model' as const : 'user' as const, 
        parts: [{ text: m.content }] 
      }));
      
      const aiResponse = await geminiService.generateAIResponse(
        "Você é um assistente de vendas da OmniFlow. Seja educado e direto.",
        history,
        input
      );
      
      setIsTyping(false);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        chatId: selectedChat.id,
        senderId: 'AI',
        content: aiResponse,
        timestamp: new Date(),
        isFromMe: true,
        interactionType: 'DM'
      };
      setMessages(prev => [...prev, aiMessage]);
    }
  };

  return (
    <div className="h-[calc(100vh-10rem)] flex bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in duration-500">
      {/* Listagem Lateral */}
      <div className="w-80 border-r border-slate-200 flex flex-col bg-slate-50/20">
        <div className="p-5 border-b border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800 text-xl tracking-tight">Conversas</h3>
            <div className="flex gap-1">
              <button className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-indigo-600 transition-colors">
                <Filter size={18} />
              </button>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Buscar chats..." 
              className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all shadow-sm"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-hide space-y-0.5 p-2">
          {Object.entries(MOCK_CONTACTS).map(([id, contact]) => {
            const isSelected = selectedChat?.contactId === id;
            const sourceInfo = SOURCE_CONFIG[contact.source];
            return (
              <div 
                key={id}
                onClick={() => setSelectedChat({ 
                  id: `c-${id}`, 
                  contactId: id, 
                  tenantId: 't1', 
                  isAIActive: true, 
                  status: 'OPEN', 
                  source: contact.source, 
                  updatedAt: new Date() 
                })}
                className={`p-4 rounded-2xl cursor-pointer transition-all flex items-center gap-3 relative group ${isSelected ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'hover:bg-white hover:shadow-sm text-slate-600'}`}
              >
                <div className="relative shrink-0">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg border-2 border-white shadow-sm ${isSelected ? 'bg-white/20' : 'bg-slate-200 text-slate-500'}`}>
                    {contact.name.charAt(0)}
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-lg flex items-center justify-center text-white border-2 border-white shadow-sm ${sourceInfo.color}`}>
                    {sourceInfo.icon}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-bold text-sm truncate">{contact.name}</span>
                    <span className={`text-[9px] font-bold ${isSelected ? 'text-indigo-100' : 'text-slate-400'}`}>14:20</span>
                  </div>
                  <p className={`text-xs truncate ${isSelected ? 'text-indigo-50' : 'text-slate-400'}`}>
                    {contact.isInCRM ? '✓ Sincronizado com CRM' : 'Novo Lead detectado'}
                  </p>
                </div>
                {!contact.isInCRM && (
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse group-hover:scale-125 transition-transform" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Janela de Chat */}
      {selectedChat && activeContact ? (
        <div className="flex-1 flex flex-col bg-slate-50/40 relative">
          <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between z-10 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 font-bold border border-slate-200">
                {activeContact.name.substring(0, 1)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-slate-800 text-lg leading-none">{activeContact.name}</h4>
                  <div className={`px-2 py-0.5 rounded-md text-[9px] font-bold text-white uppercase ${SOURCE_CONFIG[activeContact.source].color}`}>
                    {activeContact.source}
                  </div>
                  {activeContact.isInCRM && (
                    <span className="bg-amber-100 text-amber-700 text-[9px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 border border-amber-200">
                      <UserCheck size={10} /> CRM
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                    <Hash size={10} /> {activeContact.phone || '@' + activeContact.name.toLowerCase()}
                  </span>
                  {activeContact.crmStatus && (
                    <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase border ${CRM_STATUS_COLORS[activeContact.crmStatus]}`}>
                      {activeContact.crmStatus}
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-3 px-4 py-2 rounded-2xl border transition-all ${isAIEnabled ? 'bg-indigo-50 border-indigo-100 text-indigo-700 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                <Bot size={20} className={isAIEnabled ? 'animate-bounce' : ''} />
                <div className="flex flex-col">
                  <span className="text-[10px] font-extrabold tracking-tighter uppercase leading-none">Auto-Pilot</span>
                  <span className="text-[8px] font-bold opacity-60">{isAIEnabled ? 'ATIVO' : 'DESLIGADO'}</span>
                </div>
                <button 
                  onClick={() => setIsAIEnabled(!isAIEnabled)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-200 focus:outline-none ${isAIEnabled ? 'bg-indigo-600' : 'bg-slate-300'}`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition duration-200 mt-1 ${isAIEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
              <button className="p-3 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"><MoreVertical size={20} /></button>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-8 space-y-6 scrollbar-hide">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.isFromMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] rounded-3xl p-5 shadow-sm relative group transition-all hover:shadow-md ${
                  m.isFromMe 
                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 border border-slate-200 rounded-tl-none'
                }`}>
                  {m.senderId === 'AI' && (
                    <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/10">
                      <Bot size={14} className="text-white/60" />
                      <span className="text-[9px] font-bold tracking-widest uppercase text-white/80">Sugestão da IA</span>
                    </div>
                  )}
                  <p className="text-sm leading-relaxed">{m.content}</p>
                  <div className={`text-[9px] mt-2 flex items-center gap-2 justify-end font-bold uppercase opacity-60`}>
                    {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    {m.isFromMe && <CheckCircle size={10} />}
                  </div>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start animate-pulse">
                <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none p-4 flex gap-1">
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-6 bg-white border-t border-slate-200">
            <div className="flex items-end gap-3 max-w-5xl mx-auto bg-slate-50 p-3 rounded-2xl border border-slate-200 shadow-inner">
              <button className="p-3 text-slate-400 hover:text-indigo-600 transition-all active:scale-90">
                <Paperclip size={24} />
              </button>
              <textarea 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                placeholder="Escreva sua resposta ou deixe a IA responder..."
                className="flex-1 bg-transparent border-none py-3 px-2 text-sm focus:outline-none resize-none max-h-32 scrollbar-hide"
                rows={1}
              />
              <button 
                onClick={handleSendMessage}
                disabled={!input.trim()}
                className="p-4 bg-indigo-600 text-white rounded-xl shadow-xl hover:bg-indigo-700 disabled:bg-slate-300 transition-all active:scale-95"
              >
                <Send size={22} />
              </button>
            </div>
            <div className="mt-2 text-center">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                Criptografia de Ponta a Ponta Ativa
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center bg-slate-50/50">
          <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-xl border border-slate-100 mb-6 group hover:scale-110 transition-transform cursor-default">
            <MessageSquare size={48} className="text-indigo-200 group-hover:text-indigo-400 transition-colors" />
          </div>
          <h4 className="text-xl font-bold text-slate-800">Selecione uma conversa</h4>
          <p className="text-slate-500 text-sm mt-1 max-w-xs text-center">Clique em um contato na lateral para visualizar o histórico de mensagens unificado.</p>
        </div>
      )}

      {/* Painel Lateral CRM */}
      <div className="w-80 border-l border-slate-200 bg-white p-6 hidden xl:flex flex-col gap-8 overflow-y-auto">
        <section>
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <UserCheck size={18} className="text-indigo-600" /> Detalhes do Lead
            </h4>
            {!activeContact?.isInCRM && (
              <button className="flex items-center gap-1.5 px-3 py-1 bg-indigo-600 text-white rounded-lg text-[10px] font-bold hover:bg-indigo-700 shadow-md">
                <UserPlus size={12} /> SALVAR CRM
              </button>
            )}
          </div>

          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-tr from-indigo-500 to-blue-600 rounded-3xl mx-auto mb-4 flex items-center justify-center text-white text-3xl font-extrabold shadow-xl border-4 border-white">
              {activeContact?.name.charAt(0) || '?'}
            </div>
            <h5 className="font-bold text-slate-800 text-lg leading-tight">{activeContact?.name || 'Selecione um Chat'}</h5>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter mt-1">Status: {activeContact?.crmStatus || 'NOVO LEAD'}</p>
          </div>

          <div className="space-y-4">
             <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Estágio Comercial</p>
                <div className="grid grid-cols-1 gap-2">
                  {['LEAD', 'NEGOTIATION', 'CLOSED', 'LOST'].map(status => (
                    <button key={status} className={`w-full py-2.5 px-4 rounded-xl text-[10px] font-bold border transition-all flex items-center justify-between ${activeContact?.crmStatus === status ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg' : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'}`}>
                      {status}
                      {activeContact?.crmStatus === status && <CheckCircle size={12} />}
                    </button>
                  ))}
                </div>
             </div>

             <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                   <TagIcon size={12} /> Tags de Filtro
                </p>
                <div className="flex flex-wrap gap-2">
                   {activeContact?.tags.map(tag => (
                     <span key={tag} className="px-2.5 py-1.5 bg-white border border-slate-200 text-slate-600 text-[10px] font-bold rounded-xl shadow-sm">
                       #{tag}
                     </span>
                   ))}
                   <button className="px-2.5 py-1.5 border border-dashed border-indigo-300 text-indigo-500 text-[10px] font-bold rounded-xl hover:bg-indigo-50 transition-colors">
                     + NOVA TAG
                   </button>
                </div>
             </div>
          </div>
        </section>

        <div className="mt-auto pt-6 border-t border-slate-100 space-y-3">
          <button className="w-full py-4 bg-white border border-slate-200 text-slate-700 rounded-2xl text-xs font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-sm">
             <Phone size={16} /> LIGAR VIA VOIP
          </button>
          <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl text-xs font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-[0.98]">
             FINALIZAR ATENDIMENTO
          </button>
        </div>
      </div>
    </div>
  );
};

export default InboxView;
