
export enum ServiceStatus {
  HEALTHY = 'healthy',
  STARTING = 'starting',
  STOPPED = 'stopped',
  ERROR = 'error'
}

export interface DockerService {
  name: string;
  image: string;
  status: ServiceStatus;
  ports: string[];
  containerName: string;
}

export interface ChannelConfig {
  id: string;
  name: string;
  enabled: boolean;
  description: string;
  icon: string;
}

export interface NextcloudTalkSettings {
  baseUrl: string;
  botSecret: string;
  dmPolicy: 'pairing' | 'allowlist' | 'open' | 'disabled';
  webhookPort: number;
  webhookPath: string;
  apiUser: string;
}
