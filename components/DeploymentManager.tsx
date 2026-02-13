
import React, { useState, useEffect, useRef } from 'react';
import { Download, Upload, Shield, Globe, MapPin, AlertCircle, Play, Terminal, CheckCircle, Loader2, FileCode, Save, Settings2 } from 'lucide-react';

interface DeploymentConfig {
  gatewayPort: number;
  nextcloudPort: number;
  adminSecret: string;
  volumePath: string;
  networkName: string;
}

const DeploymentManager: React.FC = () => {
  const [config, setConfig] = useState<DeploymentConfig>({
    gatewayPort: 18789,
    nextcloudPort: 8080,
    adminSecret: 'openclaw-' + Math.random().toString(36).substring(7),
    volumePath: './openclaw-data',
    networkName: 'openclaw_internal'
  });

  const [isDeploying, setIsDeploying] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [deployStatus, setDeployStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const logEndRef = useRef<HTMLDivElement>(null);

  // 动态生成 Docker Compose 字符串
  const generateCompose = () => {
    return `version: '3.8'
services:
  openclaw-gateway:
    image: openclaw/gateway:latest
    container_name: openclaw-gateway
    ports:
      - "${config.gatewayPort}:18789"
    environment:
      - ADMIN_SECRET=${config.adminSecret}
      - NODE_ENV=production
    volumes:
      - ${config.volumePath}:/app/data
    networks:
      - ${config.networkName}
    restart: always

  nextcloud:
    image: nextcloud:28-apache
    container_name: nextcloud
    ports:
      - "${config.nextcloudPort}:80"
    networks:
      - ${config.networkName}
    restart: always

networks:
  ${config.networkName}:
    driver: bridge`;
  };

  useEffect(() => {
    if (logEndRef.current) logEndRef.current.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // 真实部署逻辑：对接后端 API
  const handleRemoteDeploy = async () => {
    setIsDeploying(true);
    setDeployStatus('idle');
    setLogs(["[SYSTEM] Initiating remote deployment to host...", "[SYSTEM] Sending configuration payload..."]);

    try {
      // 假设 OpenClaw 后端提供的部署接口
      const response = await fetch('/api/system/deploy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          compose: generateCompose(),
          config: config
        })
      });

      if (!response.ok) throw new Error(`Server returned ${response.status}: ${await response.text()}`);

      // 处理流式日志 (如果后端支持 SSE)
      const reader = response.body?.getReader();
      if (reader) {
        const decoder = new TextDecoder();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value);
          setLogs(prev => [...prev, chunk]);
        }
      }
      setDeployStatus('success');
    } catch (err: any) {
      setLogs(prev => [...prev, `[ERROR] Deployment failed: ${err.message}`]);
      setDeployStatus('error');
    } finally {
      setIsDeploying(false);
    }
  };

  // 下载部署文件包
  const downloadConfig = () => {
    const blob = new Blob([generateCompose()], { type: 'text/yaml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'docker-compose.yml';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Docker Infrastructure Manager</h2>
          <p className="text-slate-500 text-sm">Configure and trigger real container orchestration on this host.</p>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={downloadConfig}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
           >
            <Download className="w-4 h-4" /> Export YAML
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 左侧：配置面板 */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <Settings2 className="w-4 h-4 text-indigo-600" />
              <h3 className="font-bold text-slate-800 text-sm">Deployment Parameters</h3>
            </div>
            <div className="p-6 space-y-4">
              <ConfigInput 
                label="Gateway External Port" 
                value={config.gatewayPort} 
                onChange={(v) => setConfig({...config, gatewayPort: parseInt(v)})} 
                type="number"
              />
              <ConfigInput 
                label="Nextcloud External Port" 
                value={config.nextcloudPort} 
                onChange={(v) => setConfig({...config, nextcloudPort: parseInt(v)})} 
                type="number"
              />
              <ConfigInput 
                label="Admin Secret Key" 
                value={config.adminSecret} 
                onChange={(v) => setConfig({...config, adminSecret: v})} 
              />
              <ConfigInput 
                label="Persistent Data Path" 
                value={config.volumePath} 
                onChange={(v) => setConfig({...config, volumePath: v})} 
              />
              <div className="pt-4">
                <button
                  onClick={handleRemoteDeploy}
                  disabled={isDeploying}
                  className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
                    isDeploying 
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                      : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200'
                  }`}
                >
                  {isDeploying ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
                  {isDeploying ? 'Deploying to Server...' : 'Trigger Server Deployment'}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 leading-relaxed">
              <strong>Warning:</strong> Server deployment requires the OpenClaw Agent to be running with root/docker privileges on the host system.
            </p>
          </div>
        </div>

        {/* 右侧：实时预览与日志 */}
        <div className="lg:col-span-7 space-y-6">
          {isDeploying || logs.length > 2 ? (
            <div className="bg-slate-900 rounded-xl shadow-2xl overflow-hidden flex flex-col h-[520px]">
               <div className="px-4 py-2 bg-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-green-500" />
                  <span className="text-xs font-mono text-slate-400">Host Console Output</span>
                </div>
                {deployStatus === 'success' && <span className="text-[10px] text-green-400 font-bold uppercase">Ready</span>}
              </div>
              <div className="flex-1 p-4 font-mono text-[11px] overflow-y-auto space-y-1">
                {logs.map((log, i) => (
                  <div key={i} className={`${log.includes('[ERROR]') ? 'text-red-400' : 'text-green-500/90'}`}>
                    <span className="text-white/20 mr-2">[{i}]</span> {log}
                  </div>
                ))}
                {isDeploying && <div className="text-white animate-pulse">_ Running docker commands...</div>}
                <div ref={logEndRef} />
              </div>
            </div>
          ) : (
            <div className="bg-slate-900 rounded-xl shadow-inner overflow-hidden flex flex-col h-[520px]">
              <div className="px-4 py-2 bg-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-mono text-slate-400">Generated docker-compose.yml</span>
                </div>
                <button onClick={() => {navigator.clipboard.writeText(generateCompose()); alert('Copied!')}} className="text-[10px] text-slate-500 hover:text-white uppercase font-bold">Copy</button>
              </div>
              <pre className="flex-1 p-6 font-mono text-xs text-indigo-300 overflow-auto leading-relaxed bg-black/20">
                {generateCompose()}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ConfigInput = ({ label, value, onChange, type = 'text' }: any) => (
  <div className="space-y-1.5">
    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</label>
    <input 
      type={type} 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
    />
  </div>
);

export default DeploymentManager;
