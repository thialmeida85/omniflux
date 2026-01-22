
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Kanban, 
  BrainCircuit, 
  Users, 
  Settings, 
  LogOut,
  Bell,
  Search,
  Zap,
  Radio,
  Eye,
  AlertCircle,
  Unplug
} from 'lucide-react';
import { UserRole, Tenant, User } from './types';
import DashboardView from './components/DashboardView';
import InboxView from './components/InboxView';
import CRMView from './components/CRMView';
import AIBrainView from './components/AIBrainView';
import SettingsView from './components/SettingsView';
import BroadcastView from './components/BroadcastView';
import SocialMonitorView from './components/SocialMonitorView';

const MOCK_TENANT: Tenant = {
  id: 't-001',
  name: 'Acme Corp Brazil',
  plan: 'PRO'
};

const MOCK_USER: User = {
  id: 'u-001',
  tenantId: 't-001',
  name: 'Tiago CTO',
  email: 'tiago@acme.com',
  role: UserRole.ADMIN,
  avatar: 'https://picsum.photos/id/64/100/100'
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tenant] = useState<Tenant>(MOCK_TENANT);
  const [user] = useState<User>(MOCK_USER);
  const [isApiConnected, setIsApiConnected] = useState(false);

  useEffect(() => {
    const checkConnection = async () => {
      // @ts-ignore
      if (window.aistudio && typeof window.aistudio.hasSelectedApiKey === 'function') {
        // @ts-ignore
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setIsApiConnected(hasKey);
      }
    };
    
    checkConnection();
    
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'dashboard';
      setActiveTab(hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleConnectAPI = async () => {
    // @ts-ignore
    if (window.aistudio && typeof window.aistudio.openSelectKey === 'function') {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      // Assumimos sucesso conforme diretrizes para evitar race condition
      setIsApiConnected(true);
    }
  };

  const navigate = (tab: string) => {
    window.location.hash = tab;
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'inbox', label: 'Inbox Unificada', icon: MessageSquare },
    { id: 'monitor', label: 'Social Monitor', icon: Eye },
    { id: 'crm', label: 'CRM Kanban', icon: Kanban },
    { id: 'broadcast', label: 'Broadcast', icon: Radio },
    { id: 'brain', label: 'IA Training', icon: BrainCircuit },
    { id: 'team', label: 'Equipe', icon: Users, role: UserRole.MANAGER },
    { id: 'settings', label: 'Configurações', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'inbox': return <InboxView tenant={tenant} user={user} />;
      case 'monitor': return <SocialMonitorView tenant={tenant} />;
      case 'crm': return <CRMView tenant={tenant} />;
      case 'broadcast': return <BroadcastView tenant={tenant} />;
      case 'brain': return <AIBrainView tenant={tenant} />;
      case 'settings': return <SettingsView tenant={tenant} user={user} />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <Zap size={24} fill="currentColor" />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 text-lg leading-tight">OmniFlow</h1>
            <span className="text-xs font-semibold text-indigo-600 tracking-wider">ENTERPRISE</span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeTab === item.id 
                ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
            <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-slate-100" alt="User" />
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-slate-700 truncate">{user.name}</p>
              <p className="text-xs text-slate-400 truncate uppercase tracking-tighter">{user.role}</p>
            </div>
            <LogOut size={16} className="text-slate-400 ml-auto hover:text-red-500" />
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col relative overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar contatos, mensagens ou tickets..." 
              className="w-full bg-slate-50 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>
          <div className="flex items-center gap-6">
            {isApiConnected ? (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                API STATUS: ONLINE
              </div>
            ) : (
              <button 
                onClick={handleConnectAPI}
                className="flex items-center gap-2 px-3 py-1.5 bg-red-50 text-red-600 rounded-full text-[10px] font-bold hover:bg-red-100 transition-colors border border-red-100"
              >
                <Unplug size={12} />
                API STATUS: OFFLINE (CLIQUE PARA CONECTAR)
              </button>
            )}
            <button className="relative text-slate-500 hover:text-indigo-600 transition-colors">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide bg-slate-50">
          <div className="max-w-7xl mx-auto h-full">
            {!isApiConnected && activeTab === 'inbox' && (
              <div className="mb-8 p-6 bg-amber-50 border border-amber-200 rounded-2xl flex items-center gap-4 animate-bounce">
                <AlertCircle className="text-amber-500" size={24} />
                <div className="flex-1">
                  <h4 className="font-bold text-amber-800 text-sm">Conexão Necessária</h4>
                  <p className="text-xs text-amber-700">Para usar a Inteligência Artificial na Inbox, você precisa vincular sua chave de API Gemini.</p>
                </div>
                <button 
                  onClick={handleConnectAPI}
                  className="px-4 py-2 bg-amber-500 text-white rounded-xl text-xs font-bold hover:bg-amber-600 shadow-sm"
                >
                  Conectar Agora
                </button>
              </div>
            )}
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
