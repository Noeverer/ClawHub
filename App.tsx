
import React, { useState } from 'react';
import { LayoutDashboard, MessageSquare, ShieldCheck, Settings, Cpu, HardDrive, Terminal } from 'lucide-react';
import Dashboard from './components/Dashboard';
import NextcloudTalkConfig from './components/NextcloudTalkConfig';
import DeploymentManager from './components/DeploymentManager';
import AIAssistant from './components/AIAssistant';
import ChannelExplorer from './components/ChannelExplorer';

type Tab = 'dashboard' | 'channels' | 'nextcloud' | 'deployment' | 'ai-assistant' | 'terminal';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'channels': return <ChannelExplorer />;
      case 'nextcloud': return <NextcloudTalkConfig />;
      case 'deployment': return <DeploymentManager />;
      case 'ai-assistant': return <AIAssistant />;
      case 'terminal': return <div className="p-8 text-slate-500 italic">Terminal simulation coming soon...</div>;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Cpu className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">OpenClaw</span>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1">
          <NavItem
            icon={<LayoutDashboard className="w-5 h-5" />}
            label="Dashboard"
            active={activeTab === 'dashboard'}
            onClick={() => setActiveTab('dashboard')}
          />
          <NavItem
            icon={<MessageSquare className="w-5 h-5" />}
            label="Channels"
            active={activeTab === 'channels'}
            onClick={() => setActiveTab('channels')}
          />
          <NavItem
            icon={<ShieldCheck className="w-5 h-5" />}
            label="Nextcloud Talk"
            active={activeTab === 'nextcloud'}
            onClick={() => setActiveTab('nextcloud')}
          />
          <NavItem
            icon={<HardDrive className="w-5 h-5" />}
            label="Deployment"
            active={activeTab === 'deployment'}
            onClick={() => setActiveTab('deployment')}
          />
          <NavItem
            icon={<Cpu className="w-5 h-5" />}
            label="AI Assistant"
            active={activeTab === 'ai-assistant'}
            onClick={() => setActiveTab('ai-assistant')}
          />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <NavItem
            icon={<Terminal className="w-5 h-5" />}
            label="Console"
            active={activeTab === 'terminal'}
            onClick={() => setActiveTab('terminal')}
          />
          <div className="mt-4 p-3 bg-slate-800 rounded-lg">
            <p className="text-xs text-slate-400 mb-1">Status</p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-medium text-slate-200">Gateway Online</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <h1 className="text-lg font-semibold text-slate-800 capitalize">
            {activeTab.replace('-', ' ')}
          </h1>
          <div className="flex items-center gap-4">
            <button className="text-slate-500 hover:text-slate-800 transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs">
              AD
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto py-8 px-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 group ${
      active
        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
        : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
    }`}
  >
    <span className={`${active ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'}`}>
      {icon}
    </span>
    <span className="text-sm font-medium">{label}</span>
  </button>
);

export default App;
