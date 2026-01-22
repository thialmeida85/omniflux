
import React, { useState } from 'react';
import { 
  Send, 
  History, 
  Users, 
  Tag, 
  Calendar,
  AlertCircle,
  Clock,
  CheckCircle2,
  Trash2,
  Loader2
} from 'lucide-react';
import { Tenant } from '../types';

const BroadcastView: React.FC<{ tenant: Tenant }> = ({ tenant }) => {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [progress, setProgress] = useState(0);
  const [total] = useState(150);

  const handleSend = () => {
    setSending(true);
    let current = 0;
    const interval = setInterval(() => {
      current += 10;
      setProgress(current);
      if (current >= total) {
        clearInterval(interval);
        setTimeout(() => {
          setSending(false);
          setProgress(0);
          setMessage('');
          alert('Disparo concluído com sucesso!');
        }, 1000);
      }
    }, 400); // Simulated rate limit
  };

  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Broadcast Manager</h2>
          <p className="text-slate-500">Disparo inteligente de mensagens em massa com simulação humana.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50">
            <History size={18} /> Histórico
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center gap-4 p-4 bg-indigo-50 border border-indigo-100 rounded-2xl">
              <AlertCircle className="text-indigo-600 shrink-0" />
              <p className="text-xs text-indigo-700 leading-relaxed">
                <span className="font-bold">Atenção:</span> Nossa tecnologia de <span className="font-bold underline italic">Rate Limiting Inteligente</span> envia mensagens com intervalos variáveis (3s a 12s) para evitar banimentos.
              </p>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-600">Conteúdo da Mensagem</label>
              <textarea 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={6}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:outline-none scrollbar-hide"
                placeholder="Ex: Olá {nome}, temos uma oferta especial para você hoje!"
              />
              <div className="flex flex-wrap gap-2">
                <button onClick={() => setMessage(p => p + ' {nome}')} className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-[10px] font-bold text-slate-600 uppercase">Inserir Nome</button>
                <button onClick={() => setMessage(p => p + ' {empresa}')} className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-[10px] font-bold text-slate-600 uppercase">Inserir Empresa</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600">Público Alvo (Tags)</label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500/20">
                    <option>Todos os contatos</option>
                    <option>VIP Clients</option>
                    <option>Inativos (30 dias+)</option>
                    <option>Leads Frios</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600">Agendamento</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input type="datetime-local" className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500/20" />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
              <div className="text-xs text-slate-400 font-medium">
                Custo estimado: <span className="font-bold text-slate-700">0.05 créditos/msg</span>
              </div>
              <button 
                onClick={handleSend}
                disabled={!message.trim() || sending}
                className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 disabled:bg-slate-300 disabled:shadow-none transition-all active:scale-95"
              >
                {sending ? (
                  <><Loader2 className="animate-spin" size={20} /> Processando Fila...</>
                ) : (
                  <><Send size={20} /> Iniciar Disparo</>
                )}
              </button>
            </div>
          </div>

          {sending && (
            <div className="bg-indigo-900 p-8 rounded-3xl text-white shadow-2xl">
               <div className="flex items-center justify-between mb-4">
                 <h4 className="font-bold">Progresso do Lote #4892</h4>
                 <span className="text-indigo-300 font-mono text-xs">{progress} / {total} ENVIADOS</span>
               </div>
               <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mb-4">
                 <div 
                   className="h-full bg-emerald-400 transition-all duration-500 ease-out shadow-[0_0_15px_rgba(52,211,153,0.5)]"
                   style={{ width: `${(progress / total) * 100}%` }}
                 />
               </div>
               <div className="flex items-center gap-6">
                 <div className="flex items-center gap-2">
                    <Clock size={16} className="text-indigo-300" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-200">Tempo Restante: ~5min</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-emerald-400" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-200">Sucesso: 100%</span>
                 </div>
               </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
           <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4">Filas Pendentes</h3>
              <div className="space-y-4">
                 <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 group relative">
                    <p className="text-sm font-bold text-slate-700 mb-1">Promoção Black Friday</p>
                    <div className="flex items-center gap-2 mb-3">
                       <span className="px-2 py-0.5 bg-amber-100 text-amber-600 text-[10px] font-bold rounded-full">AGENDADO</span>
                       <span className="text-[10px] text-slate-400 font-bold uppercase">15/11 às 08:00</span>
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-slate-500 font-bold uppercase">
                       <span><Users size={12} className="inline mr-1" /> 2.540 contatos</span>
                       <button className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={14} /></button>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-6 rounded-3xl text-white">
              <h3 className="font-bold mb-2">OmniFlow Protect™</h3>
              <p className="text-xs text-indigo-100/80 leading-relaxed mb-4">Seu número está sendo monitorado contra SPAM. Nível de saúde atual: <span className="text-emerald-400 font-bold">EXCELENTE</span>.</p>
              <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full w-[95%] bg-emerald-400" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BroadcastView;
