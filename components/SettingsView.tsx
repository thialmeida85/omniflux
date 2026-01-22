
import React, { useState, useEffect } from 'react';
import { 
  Smartphone, 
  Code, 
  Cpu,
  Share2,
  Instagram,
  Mail,
  Lock,
  CheckCircle,
  AlertCircle,
  Loader2,
  Key,
  RefreshCw,
  Copy,
  Terminal,
  QrCode,
  ShieldCheck,
  Zap,
  ExternalLink
} from 'lucide-react';
import { Tenant, User } from '../types';

interface ConnectedAccount {
  id: string;
  platform: 'INSTAGRAM' | 'FACEBOOK' | 'TIKTOK' | 'WHATSAPP';
  handle: string;
  avatar: string;
  status: 'CONNECTED' | 'DISCONNECTED' | 'ERROR';
  type: 'OAUTH' | 'LEGACY' | 'INSTANCE';
}

const SettingsView: React.FC<{ tenant: Tenant, user: User }> = ({ tenant, user }) => {
  const [activeSubTab, setActiveSubTab] = useState('whatsapp');
  const [isConnecting, setIsConnecting] = useState<string | null>(null);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [waStatus, setWaStatus] = useState<'IDLE' | 'GENERATING' | 'SCANNING' | 'CONNECTED'>('IDLE');
  
  const [connectedAccounts, setConnectedAccounts] = useState<ConnectedAccount[]>([
    { id: '1', platform: 'TIKTOK', handle: 'acme_tech_br', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tiktok', status: 'CONNECTED', type: 'OAUTH' }
  ]);

  const generateQRCode = () => {
    setWaStatus('GENERATING');
    // Simula a chamada para o backend (Evolution API / Baileys)
    setTimeout(() => {
      setQrCode('https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=OmniFlow_Session_Handshake_Token_123');
      setWaStatus('SCANNING');
    }, 2000);
  };

  useEffect(() => {
    if (waStatus === 'SCANNING') {
      const timer = setTimeout(() => {
        setWaStatus('CONNECTED');
        const newAcc: ConnectedAccount = {
          id: 'wa-001',
          platform: 'WHATSAPP',
          handle: '+55 (11) 99876-5432',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=whatsapp',
          status: 'CONNECTED',
          type: 'INSTANCE'
        };
        setConnectedAccounts(prev => [...prev, newAcc]);
      }, 8000); // Simula o tempo do usuário ler o QR Code
      return () => clearTimeout(timer);
    }
  }, [waStatus]);

  const copyWidgetCode = () => {
    const code = `<script src="https://cdn.omniflow.ai/widget.js?id=${tenant.id}"></script>`;
    navigator.clipboard.writeText(code);
    alert("Código copiado! Cole antes do fechamento da tag </body> no seu site.");
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500 pb-20">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Enterprise Console</h2>
          <p className="text-slate-500">Gestão de instâncias, segurança e deploy de canais.</p>
        </div>
      </div>

      <div className="flex gap-8">
        <div className="w-64 shrink-0 space-y-1">
          <button onClick={() => setActiveSubTab('whatsapp')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeSubTab === 'whatsapp' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 hover:bg-white hover:shadow-sm'}`}>
            <Smartphone size={18} /> WhatsApp Connection
          </button>
          <button onClick={() => setActiveSubTab('social')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeSubTab === 'social' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 hover:bg-white hover:shadow-sm'}`}>
            <Share2 size={18} /> Social Accounts
          </button>
          <button onClick={() => setActiveSubTab('widget')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeSubTab === 'widget' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 hover:bg-white hover:shadow-sm'}`}>
            <Code size={18} /> Web Widget JS
          </button>
          <button onClick={() => setActiveSubTab('integrations')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all ${activeSubTab === 'integrations' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 hover:bg-white hover:shadow-sm'}`}>
            <Cpu size={18} /> IA & API Keys
          </button>
        </div>

        <div className="flex-1">
          {activeSubTab === 'whatsapp' && (
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-black text-slate-800">Conexão WhatsApp Business</h3>
                    <p className="text-sm text-slate-500 mt-1">Conecte seu número principal para automação e atendimento humano.</p>
                  </div>
                  {waStatus === 'CONNECTED' && (
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded-full border border-emerald-100 animate-pulse flex items-center gap-2">
                       <CheckCircle size={12} /> INSTÂNCIA ATIVA
                    </span>
                  )}
                </div>

                <div className="flex flex-col md:flex-row gap-12 items-center">
                  {/* QR CODE CONTAINER */}
                  <div className="relative">
                    <div className="w-64 h-64 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden shadow-inner">
                      {waStatus === 'IDLE' && (
                        <div className="text-center p-6">
                          <QrCode size={48} className="mx-auto text-slate-300 mb-4" />
                          <button 
                            onClick={generateQRCode}
                            className="text-xs font-bold text-indigo-600 hover:underline"
                          >
                            GERAR QR CODE
                          </button>
                        </div>
                      )}
                      {waStatus === 'GENERATING' && (
                        <div className="flex flex-col items-center gap-3">
                          <Loader2 className="animate-spin text-indigo-600" size={32} />
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Iniciando Container...</span>
                        </div>
                      )}
                      {waStatus === 'SCANNING' && qrCode && (
                        <div className="relative group p-2 bg-white rounded-2xl shadow-xl">
                          <img src={qrCode} alt="WhatsApp QR Code" className="w-56 h-56" />
                          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4 text-center">
                            <p className="text-[10px] font-bold text-slate-600">Abra o WhatsApp > Dispositivos Conectados > Conectar</p>
                          </div>
                        </div>
                      )}
                      {waStatus === 'CONNECTED' && (
                        <div className="flex flex-col items-center gap-3 text-emerald-500">
                          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center border-4 border-emerald-100 shadow-lg shadow-emerald-50">
                            <CheckCircle size={32} />
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-widest">Sucesso!</span>
                        </div>
                      )}
                    </div>
                    {waStatus === 'SCANNING' && (
                      <div className="absolute -top-3 -right-3 w-8 h-8 bg-amber-500 text-white rounded-full flex items-center justify-center shadow-lg border-4 border-white animate-bounce">
                        <span className="text-xs font-bold">!</span>
                      </div>
                    )}
                  </div>

                  <div className="flex-1 space-y-6">
                    <div className="space-y-2">
                      <h4 className="font-bold text-slate-800 text-sm">Instruções de Onboarding:</h4>
                      <ul className="text-xs text-slate-500 space-y-2">
                        <li className="flex items-center gap-2">
                          <div className="w-5 h-5 bg-indigo-50 text-indigo-600 rounded-md flex items-center justify-center font-bold">1</div>
                          Clique em Gerar QR Code para iniciar a instância isolada.
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-5 h-5 bg-indigo-50 text-indigo-600 rounded-md flex items-center justify-center font-bold">2</div>
                          Escaneie com seu celular no menu Dispositivos Conectados.
                        </li>
                        <li className="flex items-center gap-2">
                          <div className="w-5 h-5 bg-indigo-50 text-indigo-600 rounded-md flex items-center justify-center font-bold">3</div>
                          Aguarde a sincronização das últimas mensagens.
                        </li>
                      </ul>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex items-center gap-2 mb-2">
                        <ShieldCheck size={14} className="text-emerald-500" />
                        <span className="text-[10px] font-black text-slate-700 uppercase">Segurança de Sessão</span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-relaxed">
                        Sua sessão é armazenada em um bucket criptografado exclusivo (Multi-Tenant). Não armazenamos seu histórico completo, apenas os metadados das conversas ativas.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSubTab === 'widget' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
                  <Terminal size={120} className="text-indigo-400 -rotate-12" />
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg border border-indigo-500/30">
                      <Zap size={24} fill="currentColor" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white tracking-tight">Omni-Widget Deploy</h3>
                      <p className="text-sm text-indigo-300/60 mt-1">Integre o botão flutuante e o Webchat no seu site em segundos.</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <label className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Seu Snippet de Instalação</label>
                       <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-1">
                         <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> Produção Estável
                       </span>
                    </div>
                    
                    <div className="relative">
                      <pre className="w-full bg-black/50 border border-slate-700 rounded-2xl p-6 text-indigo-300 font-mono text-xs overflow-x-auto shadow-inner group-hover:border-indigo-500/50 transition-colors">
                        <code>{`<script>\n  window.omniflow = {\n    tenantId: "${tenant.id}",\n    position: "right-bottom",\n    theme: "indigo-dark"\n  };\n</script>\n<script src="https://cdn.omniflow.ai/v1/widget.js" async></script>`}</code>
                      </pre>
                      <button 
                        onClick={copyWidgetCode}
                        className="absolute top-4 right-4 p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-all shadow-lg active:scale-90"
                      >
                        <Copy size={18} />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                       <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                          <h4 className="text-white font-bold text-sm mb-2">Por que usar o Widget?</h4>
                          <ul className="text-xs text-indigo-100/50 space-y-2">
                             <li className="flex items-center gap-2">✓ Captação de Leads via Webchat</li>
                             <li className="flex items-center gap-2">✓ Resposta de IA 24/7 integrada</li>
                             <li className="flex items-center gap-2">✓ Tracking de origem do Lead</li>
                          </ul>
                       </div>
                       <div className="p-4 bg-indigo-600/10 border border-indigo-500/20 rounded-2xl flex flex-col justify-center text-center">
                          <p className="text-indigo-300 text-xs mb-3">Dúvidas sobre a instalação?</p>
                          <button className="py-2 bg-indigo-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 mx-auto px-6">
                            VER TUTORIAL <ExternalLink size={12} />
                          </button>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSubTab === 'social' && (
            <div className="grid grid-cols-1 gap-6">
               {/* Listagem de contas conectadas que você já tinha... */}
               <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-800 mb-6">Contas Gerenciadas</h3>
                  <div className="space-y-4">
                     {connectedAccounts.map(acc => (
                       <div key={acc.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                         <div className="flex items-center gap-4">
                            <img src={acc.avatar} className="w-10 h-10 rounded-xl" alt={acc.handle} />
                            <div>
                               <p className="text-sm font-bold text-slate-700">{acc.handle}</p>
                               <span className="text-[9px] font-bold uppercase text-slate-400">{acc.platform} • {acc.type}</span>
                            </div>
                         </div>
                         <button className="text-slate-300 hover:text-red-500 transition-colors"><RefreshCw size={16} /></button>
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
