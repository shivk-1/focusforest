import { SessionState, STORAGE_KEYS } from '../types';

export class SessionStorage {
  static async getSessionState(): Promise<SessionState> {
    const stored = await chrome.storage.local.get(STORAGE_KEYS.SESSION_STATE);
    return stored[STORAGE_KEYS.SESSION_STATE] || this.getDefaultSessionState();
  }

  static async setSessionState(newState: SessionState): Promise<void> {
    await chrome.storage.local.set({ [STORAGE_KEYS.SESSION_STATE]: newState });
  }

  static async updateSessionState(changes: Partial<SessionState>): Promise<void> {
    const existing = await this.getSessionState();
    await this.setSessionState({ ...existing, ...changes });
  }

  static async startSession(id: string): Promise<void> {
    const newState: SessionState = {
      active: true,
      sessionId: id,
      startTime: Date.now(),
      endTime: null,
      focusScore: 100,
      focusedMinutes: 0,
      distractionCount: 0,
      lastActivityTimestamp: Date.now(),
      paused: false
    };
    await this.setSessionState(newState);
  }

  static async endSession(): Promise<void> {
    const existing = await this.getSessionState();
    await this.updateSessionState({
      active: false,
      endTime: Date.now()
    });
  }

  static async resumeSession(): Promise<SessionState | null> {
    const state = await this.getSessionState();
    if (state.active && state.startTime) {
      state.lastActivityTimestamp = Date.now();
      await this.setSessionState(state);
      return state;
    }
    return null;
  }

  static async updateFocusScore(newScore: number): Promise<void> {
    const existing = await this.getSessionState();
    
    let adjustedScore;
    if (newScore > existing.focusScore) {
      adjustedScore = existing.focusScore * 0.05 + newScore * 0.95;
    } else {
      adjustedScore = existing.focusScore * 0.4 + newScore * 0.6;
    }
    
    console.log(`Focus score update: ${existing.focusScore.toFixed(1)} → ${newScore.toFixed(1)} = ${adjustedScore.toFixed(1)}`);
    
    await this.updateSessionState({ focusScore: Math.max(0, Math.min(100, adjustedScore)) });
  }

  static async incrementDistractionCount(): Promise<void> {
    const existing = await this.getSessionState();
    await this.updateSessionState({ distractionCount: existing.distractionCount + 1 });
  }

  static async updateActivityTimestamp(): Promise<void> {
    await this.updateSessionState({ lastActivityTimestamp: Date.now() });
  }

  static async setPaused(isPaused: boolean): Promise<void> {
    await this.updateSessionState({ paused: isPaused });
  }

  static async incrementFocusedMinutes(additionalMinutes: number = 1): Promise<void> {
    const existing = await this.getSessionState();
    await this.updateSessionState({ focusedMinutes: existing.focusedMinutes + additionalMinutes });
  }

  static async setFocusedMinutes(totalMinutes: number): Promise<void> {
    await this.updateSessionState({ focusedMinutes: totalMinutes });
  }

  static getDefaultSessionState(): SessionState {
    return {
      active: false,
      sessionId: '',
      startTime: null,
      endTime: null,
      focusScore: 100,
      focusedMinutes: 0,
      distractionCount: 0,
      lastActivityTimestamp: Date.now(),
      paused: false
    };
  }

  static async clearSession(): Promise<void> {
    await chrome.storage.local.remove(STORAGE_KEYS.SESSION_STATE);
  }
}

