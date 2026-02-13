
import React from 'react';
import { CHANNELS } from '../constants';
import { Power, Settings, ChevronRight } from 'lucide-react';

const ChannelExplorer: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Communication Channels</h2>
          <p className="text-slate-500">Manage how AI agents interact with external platforms.</p>
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
          Add Custom Channel
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CHANNELS.map((channel) => (
          <div key={channel.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-lg ${channel.enabled ? 'bg-indigo-50' : 'bg-slate-100'}`}>
                  <i className={`fa-brands ${channel.icon} text-2xl ${channel.enabled ? 'text-indigo-600' : 'text-slate-400'}`}></i>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={channel.enabled} className="sr-only peer" readOnly />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">{channel.name}</h3>
              <p className="text-sm text-slate-500 mb-6 min-h-[40px] leading-relaxed">
                {channel.description}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <button className="text-xs font-semibold text-slate-400 uppercase tracking-wider hover:text-indigo-600 flex items-center gap-1 transition-colors">
                  <Settings className="w-3 h-3" /> Config
                </button>
                <button className="text-xs font-semibold text-slate-400 uppercase tracking-wider hover:text-indigo-600 flex items-center gap-1 transition-colors">
                  Logs <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Placeholder for Adding More */}
        <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-center space-y-3 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
            <i className="fa-solid fa-plus text-slate-400"></i>
          </div>
          <div>
            <h3 className="font-semibold text-slate-700">Request New Channel</h3>
            <p className="text-xs text-slate-500">Signal, Slack, or Signal support coming soon.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChannelExplorer;
