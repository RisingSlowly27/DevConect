import React, { useState } from 'react';
import { Flame, Info } from 'lucide-react';

const ContributionHeatmap = ({ activityHistory }) => {
  const [filter, setFilter] = useState('all'); // 'all', 'github', 'leetcode', 'codeforces'
  const [hoveredCell, setHoveredCell] = useState(null);

  if (!activityHistory || activityHistory.length === 0) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: 'hsl(var(--text-muted))', fontStyle: 'italic' }}>
        No historical synchronization logs found. Connect coding platforms to generate activity logs.
      </div>
    );
  }

  // Get active counts based on filters
  const getCellCount = (day) => {
    if (filter === 'github') return day.commits || 0;
    if (filter === 'leetcode') return day.leetcodeSubmissions || 0;
    if (filter === 'codeforces') return day.codeforcesSubmissions || 0;
    return day.totalActivity || 0;
  };

  // Determine cell color based on count
  const getCellColor = (count) => {
    if (count === 0) return 'rgba(255, 255, 255, 0.03)'; // Empty
    if (count <= 2) return '#0e4429';   // Low
    if (count <= 4) return '#006d32';   // Medium-Low
    if (count <= 6) return '#26a641';   // Medium-High
    return '#39d353';                   // High
  };

  // Group activityHistory (assumed sorted chronologically) into weeks of 7 days
  const weeks = [];
  let currentWeek = [];

  // Pad the beginning so that rows align nicely (e.g. starting on Sunday)
  const historyCopy = [...activityHistory].sort((a, b) => a.date.localeCompare(b.date));
  
  historyCopy.forEach((day, idx) => {
    currentWeek.push(day);
    if (currentWeek.length === 7 || idx === historyCopy.length - 1) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  return (
    <div className="glass-card" style={{ padding: '24px', borderRadius: 'var(--radius-md)' }}>
      {/* Title Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Flame size={20} style={{ color: 'hsl(var(--primary))' }} />
          <h4 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Unified Contribution Heatmap</h4>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '6px', background: 'rgba(255, 255, 255, 0.03)', padding: '3px', borderRadius: '6px', border: '1px solid var(--border-light)' }}>
          {['all', 'github', 'leetcode', 'codeforces'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              style={{
                background: filter === type ? 'rgba(16, 185, 129, 0.12)' : 'transparent',
                border: 'none',
                color: filter === type ? 'hsl(var(--primary))' : 'hsl(var(--text-secondary))',
                padding: '4px 10px',
                fontSize: '0.75rem',
                fontWeight: 600,
                borderRadius: '4px',
                cursor: 'pointer',
                textTransform: 'uppercase',
                transition: 'all 0.2s ease'
              }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Container */}
      <div style={{ position: 'relative', overflowX: 'auto', paddingBottom: '10px' }}>
        <div style={{ display: 'flex', gap: '4px', minWidth: 'max-content' }}>
          {weeks.map((week, wIdx) => (
            <div key={wIdx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {week.map((day, dIdx) => {
                const count = getCellCount(day);
                const color = getCellColor(count);
                const isHovered = hoveredCell && hoveredCell.date === day.date;
                
                return (
                  <div
                    key={day.date}
                    onMouseEnter={() => setHoveredCell(day)}
                    onMouseLeave={() => setHoveredCell(null)}
                    style={{
                      width: '12px',
                      height: '12px',
                      backgroundColor: color,
                      borderRadius: '2px',
                      cursor: 'pointer',
                      border: isHovered ? '1px solid #ffffff' : '1px solid rgba(0,0,0,0.1)',
                      transition: 'all 0.15s ease'
                    }}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Grid Legend & Status tooltip */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', fontSize: '0.8rem', color: 'hsl(var(--text-secondary))' }}>
        
        {/* Hover Tooltip display */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', minHeight: '18px' }}>
          {hoveredCell ? (
            <>
              <Info size={12} style={{ color: 'hsl(var(--primary))' }} />
              <span>
                <strong>{hoveredCell.date}:</strong> {hoveredCell.commits} commits | {hoveredCell.leetcodeSubmissions} solves | {hoveredCell.codeforcesSubmissions} Cf matches
              </span>
            </>
          ) : (
            <span>Hover over grid cells to inspect specific logs</span>
          )}
        </div>

        {/* Colors Legend */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span>Less</span>
          {['rgba(255,255,255,0.03)', '#0e4429', '#006d32', '#26a641', '#39d353'].map((color, idx) => (
            <div key={idx} style={{ width: '10px', height: '10px', backgroundColor: color, borderRadius: '1.5px' }} />
          ))}
          <span>More</span>
        </div>

      </div>
    </div>
  );
};

export default ContributionHeatmap;
