import { APIConfig, STORAGE_KEYS } from '../types';

export class APIConfigManager {
  static async getConfig(): Promise<APIConfig> {
    const stored = await chrome.storage.local.get(STORAGE_KEYS.API_CONFIG);
    return stored[STORAGE_KEYS.API_CONFIG] || this.getDefaultConfig();
  }

  static async setConfig(newConfig: APIConfig): Promise<void> {
    await chrome.storage.local.set({ [STORAGE_KEYS.API_CONFIG]: newConfig });
  }

  static async updateConfig(changes: Partial<APIConfig>): Promise<void> {
    const existing = await this.getConfig();
    await this.setConfig({ ...existing, ...changes });
  }

  static getDefaultConfig(): APIConfig {
    return {
      provider: 'mock',
      apiKey: undefined,
      baseUrl: undefined,
      useCache: true
    };
  }

  static async setAPIKey(key: string): Promise<void> {
    await this.updateConfig({ apiKey: key });
  }

  static async setProvider(providerName: 'openai' | 'stability' | 'mock'): Promise<void> {
    await this.updateConfig({ provider: providerName });
  }
}

