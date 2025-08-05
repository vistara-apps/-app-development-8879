import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const MetricCard = ({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  trendValue, 
  format = 'number',
  color = 'primary' 
}) => {
  const formatValue = (val) => {
    switch (format) {
      case 'currency':
        return `$${val.toLocaleString()}`;
      case 'percentage':
        return `${val}%`;
      case 'number':
      default:
        return val.toLocaleString();
    }
  };

  const getTrendColor = () => {
    if (!trend) return '';
    return trend === 'up' ? 'text-green-600' : 'text-red-600';
  };

  const colorClasses = {
    primary: 'bg-gradient-to-br from-purple-500 to-blue-600',
    green: 'bg-gradient-to-br from-green-500 to-emerald-600',
    blue: 'bg-gradient-to-br from-blue-500 to-cyan-600',
    orange: 'bg-gradient-to-br from-orange-500 to-red-600'
  };

  return (
    <div className="metric-card">
      <div className="metric-card-header">
        <div className={`metric-card-icon ${colorClasses[color]}`}>
          <Icon size={24} color="white" />
        </div>
        {trend && (
          <div className={`metric-trend ${getTrendColor()}`}>
            {trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span className="metric-trend-value">{trendValue}</span>
          </div>
        )}
      </div>
      <div className="metric-card-content">
        <div className="metric-card-value">{formatValue(value)}</div>
        <div className="metric-card-title">{title}</div>
      </div>
    </div>
  );
};

export default MetricCard;
