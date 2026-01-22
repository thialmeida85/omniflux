
import React, { useState } from 'react';
import { 
  BrainCircuit, 
  Save, 
  Upload, 
  FileText, 
  Link as LinkIcon,
  Play,
  HelpCircle,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { Tenant } from '../types';

const AIBrainView: React.FC<{ tenant: Tenant }> = ({ tenant }) => {
  const [prompt, setPrompt] = useState('Você é o assistente virtual da Acme Corp. Seu objetivo é ajudar clientes com dúvidas sobre preços, suporte técnico básico e agendamento de reuniões. Sempre seja educado, profissional e use emojis moderadamente.');
  const [temperature, setTemperature] = useState(0.7);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">AI Brain Module</h2>
          <p className="text-slate-500">Configure a personalidade e a base de conhecimento da sua Inteligência Artificial.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95">
          <Save size={20} /> Salvar Alterações
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Personality Config */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Sparkles size={24} /></div>
              <h3 className="text-xl font-bold text-slate-800">Prompt do Sistema</h3>
            </div>
            
            <div className="space-y-4">
              <label className="text-sm font-semibold text-slate-600 block">
                Personalidade e Instruções Principais
                <span className="text-xs font-normal text-slate-400 ml-2">(O comportamento base da IA)</span>
              </label>
              <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={8}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:outline-none scrollbar-hide"
                placeholder="Ex: Você é um vendedor focado em conversão..."
              />
              <div className="flex items-center justify-between pt-4">
                 <div>
                   <label className="text-sm font-semibold text-slate-600 block mb-1">Criatividade (Temperature)</label>
                   <p className="text-xs text-slate-400">0.0 (Focado) — 1.0 (Criativo)</p>
                 </div>
                 <div className="flex items-center gap-4">
                   <input 
                    type="range" 
                    min="0" 
                    max="1" 
                    step="0.1" 
                    value={temperature}
                    onChange={(e) => setTemperature(parseFloat(e.target.value))}
                    className="w-48 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                   />
                   <span className="font-bold text-indigo-600 w-8">{temperature}</span>
                 </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><FileText size={24} /></div>
                <h3 className="text-xl font-bold text-slate-800">Base de Conhecimento (RAG)</h3>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-lg text-sm font-semibold hover:bg-slate-100 transition-colors">
                <Upload size={18} /> Subir PDF/CSV
              </button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-red-500 shadow-sm"><FileText size={20} /></div>
                  <div>
                    <p className="text-sm font-bold text-slate-700">tabela_precos_2024.pdf</p>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">PDF • 1.2MB • Processado</p>
                  </div>
                </div>
                <button className="text-slate-300 hover:text-red-500 transition-colors"><Save size={18} /></button>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-blue-500 shadow-sm"><LinkIcon size={20} /></div>
                  <div>
                    <p className="text-sm font-bold text-slate-700">acme.com/faq-principal</p>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">URL • Web Scraped • 12/05</p>
                  </div>
                </div>
                <button className="text-slate-300 hover:text-red-500 transition-colors"><Save size={18} /></button>
              </div>
            </div>
          </div>
        </div>

        {/* Playground / Preview */}
        <div className="space-y-6">
          <div className="bg-indigo-900 text-white p-8 rounded-3xl shadow-xl shadow-indigo-200 h-full flex flex-col">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-indigo-300 backdrop-blur-md">
                <Play size={24} fill="currentColor" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Playground</h3>
                <p className="text-indigo-300/70 text-xs font-medium">Teste sua IA em tempo real</p>
              </div>
            </div>

            <div className="flex-1 bg-white/5 rounded-2xl p-4 mb-6 border border-white/10 overflow-y-auto min-h-[300px] flex flex-col gap-4">
               <div className="bg-white/10 p-3 rounded-xl rounded-tl-none self-start text-sm">
                 Olá! Como posso te ajudar hoje com a Acme Corp?
               </div>
               <div className="bg-indigo-500/30 p-3 rounded-xl rounded-tr-none self-end text-sm">
                 Quais são os planos disponíveis?
               </div>
               <div className="bg-white/10 p-3 rounded-xl rounded-tl-none self-start text-sm italic text-white/50">
                 A IA está pensando...
               </div>
            </div>

            <div className="relative">
              <input 
                type="text" 
                placeholder="Digite para testar..." 
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 pl-4 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-white text-indigo-900 rounded-lg shadow-lg">
                <MessageSquare size={16} />
              </button>
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/10 text-center">
              <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                <HelpCircle size={12} /> Dica: Use RAG para citar fontes
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIBrainView;
