
import React from 'react';
import { Activity, Server, Database, Globe, MessageSquare, Cpu, ShieldCheck } from 'lucide-react';
import { DOCKER_SERVICES } from '../constants';
import { ServiceStatus } from '../types';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard title="Active Channels" value="3" icon={<Globe className="text-blue-500" />} change="+1 today" />
        <StatCard title="Messages Handled" value="1,284" icon={<Activity className="text-green-500" />} change="+12% weekly" />
        <StatCard title="Healthy Services" value="3 / 3" icon={<Server className="text-indigo-500" />} status="Optimal" />
        <StatCard title="Storage Used" value="1.2 GB" icon={<Database className="text-amber-500" />} status="12% of 10GB" />
      </div>

      {/* Service Status Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="font-semibold text-slate-800">Docker Infrastructure Status</h2>
          <button className="text-sm text-indigo-600 font-medium hover:underline">Refresh Status</button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-3">Service</th>
              <th className="px-6 py-3">Container Name</th>
              <th className="px-6 py-3">Image</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Ports</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {DOCKER_SERVICES.map((service, idx) => (
              <tr key={idx} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-700">{service.name}</td>
                <td className="px-6 py-4 text-slate-600 text-sm font-mono">{service.containerName}</td>
                <td className="px-6 py-4 text-slate-500 text-sm">{service.image}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    service.status === ServiceStatus.HEALTHY ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {service.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-500 text-sm">
                  {service.ports.join(', ')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Deployment Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-semibold text-slate-800 mb-4">Internal Network Configuration</h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Subnet</span>
              <code className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">172.20.0.0/16</code>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Gateway IP</span>
              <code className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">172.20.0.1</code>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Service Discovery</span>
              <code className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">Enabled (Docker Bridge)</code>
            </div>
          </div>
          <button className="mt-6 w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors">
            View Full Network Map
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-semibold text-slate-800 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <ActivityItem time="2 mins ago" text="Message received from Nextcloud user 'admin'" type="message" />
            <ActivityItem time="15 mins ago" text="Anthropic API call successful (Claude-3-Opus)" type="api" />
            <ActivityItem time="1 hour ago" text="Gateway container health check passed" type="system" />
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, change, status }: any) => (
  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between mb-4">
      <div className="p-2 rounded-lg bg-slate-50">{icon}</div>
      {change && <span className="text-[10px] font-bold text-green-600 uppercase tracking-wider">{change}</span>}
      {status && <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">{status}</span>}
    </div>
    <div>
      <h4 className="text-slate-500 text-sm font-medium">{title}</h4>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
    </div>
  </div>
);

const ActivityItem = ({ time, text, type }: any) => {
  const icons = {
    message: <MessageSquare className="w-4 h-4 text-blue-500" />,
    api: <Cpu className="w-4 h-4 text-indigo-500" />,
    system: <ShieldCheck className="w-4 h-4 text-green-500" />
  };
  return (
    <div className="flex items-start gap-3">
      <div className="mt-1">{icons[type as keyof typeof icons]}</div>
      <div>
        <p className="text-sm text-slate-700 leading-tight">{text}</p>
        <span className="text-xs text-slate-400">{time}</span>
      </div>
    </div>
  );
};

export default Dashboard;
