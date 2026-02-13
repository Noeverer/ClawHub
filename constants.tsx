
import React from 'react';
import { DockerService, ServiceStatus, ChannelConfig } from './types';

export const DOCKER_SERVICES: DockerService[] = [
  {
    name: 'OpenClaw Gateway',
    image: 'openclaw:local',
    status: ServiceStatus.HEALTHY,
    ports: ['18789:18789', '8788:8788'],
    containerName: 'openclaw-gateway'
  },
  {
    name: 'Nextcloud App',
    image: 'nextcloud:28-apache',
    status: ServiceStatus.HEALTHY,
    ports: ['8080:80'],
    containerName: 'nextcloud'
  },
  {
    name: 'Nextcloud DB',
    image: 'mariadb:10.11',
    status: ServiceStatus.HEALTHY,
    ports: ['3306:3306'],
    containerName: 'nextcloud-db'
  }
];

export const CHANNELS: ChannelConfig[] = [
  { id: 'nextcloud-talk', name: 'Nextcloud Talk', enabled: true, description: 'Direct messages, groups, and reactions.', icon: 'fa-comments' },
  { id: 'whatsapp', name: 'WhatsApp', enabled: false, description: 'Secure messaging via WhatsApp.', icon: 'fa-whatsapp' },
  { id: 'telegram', name: 'Telegram', enabled: true, description: 'Broadcasting and bot automation.', icon: 'fa-paper-plane' },
  { id: 'discord', name: 'Discord', enabled: false, description: 'Community engagement and alerts.', icon: 'fa-discord' },
  { id: 'gmail', name: 'Gmail', enabled: true, description: 'Email to AI gateway with Pub/Sub.', icon: 'fa-envelope' }
];

export const SYSTEM_INSTRUCTION = `
You are the OpenClaw System Assistant. Your goal is to help users configure and maintain their OpenClaw AI Gateway.
You have deep knowledge of the following:
1. Docker Compose deployment for Nextcloud and OpenClaw.
2. Nextcloud Talk integration (bot secrets, OCC commands, dmPolicies).
3. Gmail integration via Pub/Sub.
4. Internal network migration and air-gapped deployments.

When helping users, provide exact code snippets, terminal commands (like 'openclaw plugins install'), and configuration JSON structures.
Keep answers concise and technical.
`;
