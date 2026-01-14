import React from 'react';
import { SessionState } from '../shared/types';

interface SessionControlsProps {
  session: SessionState;
  onStartSession: () => void;
  onEndSession: () => void;
}

export const SessionControls: React.FC<SessionControlsProps> = ({
  session: currentSession,
  onStartSession: handleStart,
  onEndSession: handleEnd
}) => {
  return (
    <div className="session-controls">
      {!currentSession.active ? (
        <button className="btn btn-start" onClick={handleStart}>
          Start Session
        </button>
      ) : (
        <button className="btn btn-end" onClick={handleEnd}>
          End Session
        </button>
      )}
      {currentSession.active && currentSession.paused && (
        <div className="paused-indicator">⏸️ Paused</div>
      )}
    </div>
  );
};

