import { WildfireController } from '../shared/forest/fire_system';
import { ForestStorage } from '../shared/storage/forest_storage';
import { SessionStorage } from '../shared/storage/session_storage';

export class FireMonitor {
  private static updateInterval: number | null = null;

  static startMonitoring(): void {
    console.log('🔥 Wildfire monitoring started');
    this.updateInterval = window.setInterval(async () => {
      const session = await SessionStorage.getSessionState();
      if (!session.active) {
        return;
      }

      const forestState = await ForestStorage.getForestState();
      if (forestState.wildfire.active) {
        console.log(`🔥 Updating wildfire - ${forestState.wildfire.affectedTreeIds.length} trees burning`);
        await WildfireController.updateWildfire();
      }
    }, 1000);
  }

  static stopMonitoring(): void {
    if (this.updateInterval !== null) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
  }

  static async triggerWildfire(): Promise<void> {
    await WildfireController.startWildfire();
  }

  static async stopWildfire(): Promise<void> {
    await WildfireController.stopWildfire();
  }

  static async recoverTrees(): Promise<void> {
    await WildfireController.recoverTrees();
  }
}

