import React from 'react';

const SimpleChart = ({ data, type = 'bar', height = 200, color = '#667eea' }) => {
  if (!data || data.length === 0) {
    return (
      <div className="simple-chart-empty" style={{ height }}>
        <p>No data available</p>
      </div>
    );
  }

  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;

  const renderBarChart = () => (
    <div className="simple-chart-bars" style={{ height }}>
      {data.map((item, index) => {
        const barHeight = ((item.value - minValue) / range) * (height - 40);
        return (
          <div key={index} className="simple-chart-bar-container">
            <div 
              className="simple-chart-bar"
              style={{ 
                height: `${barHeight}px`,
                backgroundColor: color,
                opacity: 0.8 + (0.2 * (item.value / maxValue))
              }}
              title={`${item.label}: ${item.value}`}
            />
            <div className="simple-chart-bar-label">{item.label}</div>
          </div>
        );
      })}
    </div>
  );

  const renderLineChart = () => {
    const points = data.map((item, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - ((item.value - minValue) / range) * 80;
      return `${x},${y}`;
    }).join(' ');

    return (
      <div className="simple-chart-line" style={{ height }}>
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline
            fill="none"
            stroke={color}
            strokeWidth="2"
            points={points}
            vectorEffect="non-scaling-stroke"
          />
          {data.map((item, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = 100 - ((item.value - minValue) / range) * 80;
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="3"
                fill={color}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
        <div className="simple-chart-line-labels">
          {data.map((item, index) => (
            <span key={index} className="simple-chart-line-label">
              {item.label}
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="simple-chart">
      {type === 'line' ? renderLineChart() : renderBarChart()}
    </div>
  );
};

export default SimpleChart;
