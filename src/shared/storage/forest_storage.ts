import { ForestState, Tree, Animal, WildfireState, STORAGE_KEYS } from '../types';

export class ForestStorage {
  static async getForestState(): Promise<ForestState> {
    const stored = await chrome.storage.local.get(STORAGE_KEYS.FOREST_STATE);
    return stored[STORAGE_KEYS.FOREST_STATE] || this.getDefaultForestState();
  }

  static async setForestState(newState: ForestState): Promise<void> {
    await chrome.storage.local.set({ [STORAGE_KEYS.FOREST_STATE]: newState });
  }

  static async updateForestState(changes: Partial<ForestState>): Promise<void> {
    const existing = await this.getForestState();
    await this.setForestState({ ...existing, ...changes });
  }

  static async addTree(newTree: Tree): Promise<void> {
    const state = await this.getForestState();
    state.trees.push(newTree);
    state.lastUpdate = Date.now();
    await this.setForestState(state);
  }

  static async updateTree(id: string, changes: Partial<Tree>): Promise<void> {
    const state = await this.getForestState();
    const idx = state.trees.findIndex(t => t.id === id);
    if (idx !== -1) {
      state.trees[idx] = { ...state.trees[idx], ...changes };
      state.lastUpdate = Date.now();
      await this.setForestState(state);
    }
  }

  static async removeTree(id: string): Promise<void> {
    const state = await this.getForestState();
    state.trees = state.trees.filter(t => t.id !== id);
    state.lastUpdate = Date.now();
    await this.setForestState(state);
  }

  static async addAnimal(newAnimal: Animal): Promise<void> {
    const state = await this.getForestState();
    state.animals.push(newAnimal);
    state.lastUpdate = Date.now();
    await this.setForestState(state);
  }

  static async updateAnimal(id: string, changes: Partial<Animal>): Promise<void> {
    const state = await this.getForestState();
    const idx = state.animals.findIndex(a => a.id === id);
    if (idx !== -1) {
      state.animals[idx] = { ...state.animals[idx], ...changes };
      state.lastUpdate = Date.now();
      await this.setForestState(state);
    }
  }

  static async updateWildfire(changes: Partial<WildfireState>): Promise<void> {
    const state = await this.getForestState();
    state.wildfire = { ...state.wildfire, ...changes };
    state.lastUpdate = Date.now();
    await this.setForestState(state);
  }

  static async initializeForest(): Promise<void> {
    const state = this.getDefaultForestState();
    state.sessionActive = true;
    await this.setForestState(state);
  }

  static async clearForest(): Promise<void> {
    await chrome.storage.local.remove(STORAGE_KEYS.FOREST_STATE);
  }

  static getDefaultForestState(): ForestState {
    return {
      trees: [],
      animals: [],
      wildfire: {
        active: false,
        level: 0,
        affectedTreeIds: [],
        startTime: null,
        spreadingRate: 0.1
      },
      sessionActive: false,
      focusMinutes: 0,
      lastUpdate: Date.now()
    };
  }

  static async getTreeCount(): Promise<number> {
    const state = await this.getForestState();
    return state.trees.filter(t => t.status === 'healthy').length;
  }

  static async getBurnedTreeCount(): Promise<number> {
    const state = await this.getForestState();
    return state.trees.filter(t => t.status === 'burnt').length;
  }

  static async getBurningTreeCount(): Promise<number> {
    const state = await this.getForestState();
    return state.trees.filter(t => t.status === 'burning').length;
  }
}

