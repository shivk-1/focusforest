import React, { useState } from 'react';
import { SessionState, ForestState, FocusMetrics } from '../shared/types';
import { formatTime, formatMinutes } from '../shared/utils/helpers';

interface StatsPanelProps {
  session: SessionState;
  forest: ForestState;
  focusMetrics: FocusMetrics;
  showCharts?: boolean;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({
  session: currentSession,
  forest: forestData,
  focusMetrics: metrics,
  showCharts: initialShowCharts = false
}) => {
  const [chartsVisible, setChartsVisible] = useState(initialShowCharts);

  const duration = currentSession.active && currentSession.startTime
    ? Date.now() - currentSession.startTime
    : 0;

  const healthyCount = forestData.trees.filter(t => t.status === 'healthy').length;
  const burntCount = forestData.trees.filter(t => t.status === 'burnt').length;
  const burningCount = forestData.trees.filter(t => t.status === 'burning').length;
  const totalCount = healthyCount + burntCount + burningCount;

  return (
    <div className="stats-panel">
      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-label">Session Time</span>
          <span className="stat-value">{formatTime(duration)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Focus Score</span>
          <span className="stat-value">{Math.round(currentSession.focusScore)}%</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Trees Grown</span>
          <span className="stat-value">{healthyCount}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Focused Minutes</span>
          <span className="stat-value">{currentSession.focusedMinutes}</span>
        </div>
      </div>

      {chartsVisible && (
        <div className="charts-container">
          <div className="chart-wrapper">
            <h3>Focus Score</h3>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ 
                  width: `${currentSession.focusScore}%`,
                  backgroundColor: currentSession.focusScore > 70 ? '#228B22' : currentSession.focusScore > 40 ? '#FFA500' : '#FF4500'
                }}
              />
              <span className="progress-label">{Math.round(currentSession.focusScore)}%</span>
            </div>
          </div>
          <div className="chart-wrapper">
            <h3>Forest Status</h3>
            <div className="tree-stats">
              <div className="tree-stat-item">
                <div className="tree-stat-bar" style={{ 
                  width: totalCount > 0 ? `${(healthyCount / totalCount) * 100}%` : '0%',
                  backgroundColor: '#228B22'
                }} />
                <span>Healthy: {healthyCount}</span>
              </div>
              <div className="tree-stat-item">
                <div className="tree-stat-bar" style={{ 
                  width: totalCount > 0 ? `${(burningCount / totalCount) * 100}%` : '0%',
                  backgroundColor: '#FF4500'
                }} />
                <span>Burning: {burningCount}</span>
              </div>
              <div className="tree-stat-item">
                <div className="tree-stat-bar" style={{ 
                  width: totalCount > 0 ? `${(burntCount / totalCount) * 100}%` : '0%',
                  backgroundColor: '#2F2F2F'
                }} />
                <span>Burnt: {burntCount}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <button 
        className="btn-toggle-charts"
        onClick={() => setChartsVisible(!chartsVisible)}
      >
        {chartsVisible ? 'Hide Charts' : 'Show Charts'}
      </button>
    </div>
  );
};

