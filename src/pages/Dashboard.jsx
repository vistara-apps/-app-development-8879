import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, Target, DollarSign, Eye, Heart, Share } from 'lucide-react';

const Dashboard = () => {
  const [metrics, setMetrics] = useState({
    totalViews: 12540,
    engagement: 8.7,
    conversions: 156,
    revenue: 2340
  });

  const [recentCampaigns, setRecentCampaigns] = useState([
    {
      id: 1,
      name: 'DeFi Mini App Promotion',
      status: 'active',
      impressions: 5200,
      clicks: 340,
      conversions: 45,
      spent: 120
    },
    {
      id: 2,
      name: 'NFT Gallery Launch',
      status: 'completed',
      impressions: 8900,
      clicks: 567,
      conversions: 78,
      spent: 200
    },
    {
      id: 3,
      name: 'Creator Tools Promo',
      status: 'pending',
      impressions: 0,
      clicks: 0,
      conversions: 0,
      spent: 0
    }
  ]);

  const getStatusClass = (status) => {
    switch (status) {
      case 'active': return 'status-active';
      case 'completed': return 'status-completed';
      case 'pending': return 'status-pending';
      default: return 'status-pending';
    }
  };

  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '32px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Dashboard</h1>
        <p style={{ color: '#6b7280' }}>Track your promotion performance and audience growth</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-2" style={{ marginBottom: '32px' }}>
        <div className="card">
          <h2 style={{ marginBottom: '24px', fontSize: '1.25rem' }}>Key Metrics</h2>
          <div className="grid grid-2">
            <div className="metric">
              <div className="metric-value">{metrics.totalViews.toLocaleString()}</div>
              <div className="metric-label">
                <Eye size={16} style={{ display: 'inline', marginRight: '4px' }} />
                Total Views
              </div>
            </div>
            <div className="metric">
              <div className="metric-value">{metrics.engagement}%</div>
              <div className="metric-label">
                <Heart size={16} style={{ display: 'inline', marginRight: '4px' }} />
                Engagement Rate
              </div>
            </div>
            <div className="metric">
              <div className="metric-value">{metrics.conversions}</div>
              <div className="metric-label">
                <Target size={16} style={{ display: 'inline', marginRight: '4px' }} />
                Conversions
              </div>
            </div>
            <div className="metric">
              <div className="metric-value">${metrics.revenue}</div>
              <div className="metric-label">
                <DollarSign size={16} style={{ display: 'inline', marginRight: '4px' }} />
                Revenue
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '24px', fontSize: '1.25rem' }}>Quick Actions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button className="btn">
              <Target size={16} />
              Create New Campaign
            </button>
            <button className="btn btn-secondary">
              <Users size={16} />
              Find Influencers
            </button>
            <button className="btn btn-secondary">
              <TrendingUp size={16} />
              View Analytics
            </button>
          </div>
        </div>
      </div>

      {/* Recent Campaigns */}
      <div className="card">
        <h2 style={{ marginBottom: '24px', fontSize: '1.25rem' }}>Recent Campaigns</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ textAlign: 'left', padding: '12px 0', fontWeight: '600' }}>Campaign</th>
                <th style={{ textAlign: 'left', padding: '12px 0', fontWeight: '600' }}>Status</th>
                <th style={{ textAlign: 'left', padding: '12px 0', fontWeight: '600' }}>Impressions</th>
                <th style={{ textAlign: 'left', padding: '12px 0', fontWeight: '600' }}>Clicks</th>
                <th style={{ textAlign: 'left', padding: '12px 0', fontWeight: '600' }}>Conversions</th>
                <th style={{ textAlign: 'left', padding: '12px 0', fontWeight: '600' }}>Spent</th>
              </tr>
            </thead>
            <tbody>
              {recentCampaigns.map((campaign) => (
                <tr key={campaign.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '16px 0' }}>{campaign.name}</td>
                  <td style={{ padding: '16px 0' }}>
                    <span className={`status-badge ${getStatusClass(campaign.status)}`}>
                      {campaign.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px 0' }}>{campaign.impressions.toLocaleString()}</td>
                  <td style={{ padding: '16px 0' }}>{campaign.clicks.toLocaleString()}</td>
                  <td style={{ padding: '16px 0' }}>{campaign.conversions}</td>
                  <td style={{ padding: '16px 0' }}>${campaign.spent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;