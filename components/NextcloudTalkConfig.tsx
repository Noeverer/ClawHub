
import React, { useState } from 'react';
import { Copy, Terminal, ExternalLink, RefreshCcw, MessageSquare } from 'lucide-react';

const NextcloudTalkConfig: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ui' | 'cli'>('ui');

  const occCommand = `./occ talk:bot:install "OpenClaw" "shared-secret-key-123" "http://172.20.0.1:8788/nextcloud-talk-webhook" --feature reaction`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-indigo-600 rounded-2xl p-8 text-white flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Nextcloud Talk Integration</h2>
          <p className="text-indigo-100 max-w-xl">
            OpenClaw connects to Nextcloud Talk using the official Bot API. This allows AI assistants to join conversations, react to messages, and use markdown formatting.
          </p>
        </div>
        <div className="hidden md:block">
          <MessageSquare className="w-20 h-20 text-indigo-400 opacity-50" />
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => setActiveTab('ui')}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
            activeTab === 'ui' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-500 hover:bg-slate-100'
          }`}
        >
          Visual Config
        </button>
        <button
          onClick={() => setActiveTab('cli')}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
            activeTab === 'cli' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-500 hover:bg-slate-100'
          }`}
        >
          CLI Setup Guide
        </button>
      </div>

      {activeTab === 'ui' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-semibold text-slate-800">Connection Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputGroup label="Base URL" value="http://nextcloud:80" placeholder="https://cloud.yourdomain.com" />
                <InputGroup label="Bot Secret" value="shared-secret-key-123" type="password" />
                <InputGroup label="API User" value="admin" />
                <InputGroup label="API Password" value="••••••••••••" type="password" />
              </div>
              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button className="px-4 py-2 text-slate-600 text-sm font-medium hover:bg-slate-50 rounded-lg flex items-center gap-2">
                  <RefreshCcw className="w-4 h-4" /> Test Connection
                </button>
                <button className="px-6 py-2 bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 rounded-lg shadow-sm">
                  Save Changes
                </button>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-semibold text-slate-800">Behavior & Policy</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-700">DM Policy</p>
                    <p className="text-xs text-slate-500">Control who can initiate private chats with the AI</p>
                  </div>
                  <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500">
                    <option value="pairing">Pairing (Secure)</option>
                    <option value="allowlist">Allowlist</option>
                    <option value="open">Open (Public)</option>
                    <option value="disabled">Disabled</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-700">History Limit</p>
                    <p className="text-xs text-slate-500">Number of previous messages provided as context</p>
                  </div>
                  <input type="number" defaultValue={50} className="w-20 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm text-right" />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-900 p-6 rounded-xl text-slate-300 space-y-4">
              <div className="flex items-center gap-2 text-indigo-400">
                <Terminal className="w-5 h-5" />
                <h3 className="font-semibold">Quick Start</h3>
              </div>
              <p className="text-sm leading-relaxed">
                Run this command on your Nextcloud server to register the OpenClaw bot:
              </p>
              <div className="bg-black/50 p-3 rounded-lg font-mono text-xs break-all relative group">
                {occCommand}
                <button
                  onClick={() => copyToClipboard(occCommand)}
                  className="absolute top-2 right-2 p-1.5 bg-slate-800 hover:bg-slate-700 rounded text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Copy className="w-3 h-3" />
                </button>
              </div>
              <p className="text-xs text-slate-500 italic">
                * Ensure the webhook URL is accessible from the Nextcloud container.
              </p>
            </div>

            <div className="bg-amber-50 p-5 rounded-xl border border-amber-200">
              <h4 className="text-amber-800 font-semibold text-sm mb-2 flex items-center gap-2">
                <ExternalLink className="w-4 h-4" /> Documentation
              </h4>
              <ul className="text-xs text-amber-700 space-y-2 list-disc pl-4">
                <li><a href="#" className="hover:underline">Nextcloud Talk Bot API Reference</a></li>
                <li><a href="#" className="hover:underline">Formatting Markdown for Talk</a></li>
                <li><a href="#" className="hover:underline">Handling reactions via OpenClaw</a></li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Detailed CLI Setup</h3>
          <ol className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
            <Step number={1} title="Install the Nextcloud Talk Plugin">
              <p className="text-sm text-slate-600 mb-3">Open a terminal in the OpenClaw container or host:</p>
              <CodeBlock code="openclaw plugins install @openclaw/nextcloud-talk" />
            </Step>
            <Step number={2} title="Configure Nextcloud OCC">
              <p className="text-sm text-slate-600 mb-3">Register the bot with your shared secret:</p>
              <CodeBlock code={occCommand} />
            </Step>
            <Step number={3} title="Restart Gateway">
              <p className="text-sm text-slate-600 mb-3">The gateway needs a restart to initialize the new plugin:</p>
              <CodeBlock code="docker restart openclaw-gateway" />
            </Step>
          </ol>
        </div>
      )}
    </div>
  );
};

const InputGroup = ({ label, value, type = 'text', placeholder }: any) => (
  <div className="space-y-1.5">
    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</label>
    <input
      type={type}
      defaultValue={value}
      placeholder={placeholder}
      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
    />
  </div>
);

const Step = ({ number, title, children }: any) => (
  <li className="pl-10 relative">
    <span className="absolute left-0 top-0 w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center z-10">
      {number}
    </span>
    <h4 className="font-semibold text-slate-800 mb-2">{title}</h4>
    {children}
  </li>
);

const CodeBlock = ({ code }: { code: string }) => (
  <div className="bg-slate-900 text-indigo-300 p-4 rounded-lg font-mono text-sm relative group overflow-x-auto whitespace-pre">
    {code}
    <button className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 bg-slate-800 rounded">
      <Copy className="w-3 h-3 text-slate-400" />
    </button>
  </div>
);

export default NextcloudTalkConfig;
