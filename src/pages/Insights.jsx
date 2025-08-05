import React, { useState } from 'react';
import { BarChart3, Users, TrendingUp, Calendar } from 'lucide-react';

const Insights = () => {
  const [timeframe, setTimeframe] = useState('7days');
  
  const audienceData = {
    totalFollowers: 4280,
    growthRate: 12.5,
    engagementRate: 8.7,
    topInterests: [
      { interest: 'DeFi', percentage: 45 },
      { interest: 'NFTs', percentage: 32 },
      { interest: 'Gaming', percentage: 28 },
      { interest: 'Social', percentage: 25 },
      { interest: 'Trading', percentage: 18 }
    ]
  };

  const contentPerformance = [
    {
      id: 1,
      title: 'DeFi Yield Farming Guide',
      type: 'Mini App',
      views: 2340,
      engagement: 9.2,
      conversions: 45
    },
    {
      id: 2,
      title: 'NFT Portfolio Tracker',
      type: 'Mini App',
      views: 1890,
      engagement: 11.5,
      conversions: 38
    },
    {
      id: 3,
      title: 'Crypto Market Analysis',
      type: 'Content',
      views: 3200,
      engagement: 7.8,
      conversions: 62
    }
  ];

  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '32px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Audience Insights</h1>
        <p style={{ color: '#6b7280' }}>Understand your audience and optimize your content strategy</p>
      </div>

      {/* Time Filter */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.25rem' }}>
            <Calendar size={20} style={{ display: 'inline', marginRight: '8px' }} />
            Analytics Period
          </h2>
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="form-input"
            style={{ width: 'auto' }}
          >
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
            <option value="90days">Last 90 days</option>
            <option value="1year">Last year</option>
          </select>
        </div>
      </div>

      <div className="grid grid-2">
        {/* Audience Overview */}
        <div className="card">
          <h2 style={{ marginBottom: '24px', fontSize: '1.25rem' }}>
            <Users size={20} style={{ display: 'inline', marginRight: '8px' }} />
            Audience Overview
          </h2>
          
          <div className="grid grid-2" style={{ marginBottom: '24px' }}>
            <div className="metric">
              <div className="metric-value">{audienceData.totalFollowers.toLocaleString()}</div>
              <div className="metric-label">Total Followers</div>
            </div>
            <div className="metric">
              <div className="metric-value">+{audienceData.growthRate}%</div>
              <div className="metric-label">Growth Rate</div>
            </div>
          </div>

          <div className="metric" style={{ marginBottom: '24px' }}>
            <div className="metric-value">{audienceData.engagementRate}%</div>
            <div className="metric-label">Average Engagement Rate</div>
          </div>

          <h3 style={{ marginBottom: '16px', fontSize: '1rem' }}>Audience Interests</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {audienceData.topInterests.map((item, index) => (
              <div key={index}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>{item.interest}</span>
                  <span>{item.percentage}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${item.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Demographics */}
        <div className="card">
          <h2 style={{ marginBottom: '24px', fontSize: '1.25rem' }}>
            <BarChart3 size={20} style={{ display: 'inline', marginRight: '8px' }} />
            Demographics
          </h2>
          
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '16px', fontSize: '1rem' }}>Age Distribution</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>18-24</span>
                  <span>25%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '25%' }}></div>
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>25-34</span>
                  <span>45%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '45%' }}></div>
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>35-44</span>
                  <span>20%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '20%' }}></div>
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>45+</span>
                  <span>10%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '10%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '16px', fontSize: '1rem' }}>Geographic Distribution</h3>
            <div className="grid grid-2">
              <div className="metric">
                <div className="metric-value">45%</div>
                <div className="metric-label">North America</div>
              </div>
              <div className="metric">
                <div className="metric-value">30%</div>
                <div className="metric-label">Europe</div>
              </div>
              <div className="metric">
                <div className="metric-value">15%</div>
                <div className="metric-label">Asia</div>
              </div>
              <div className="metric">
                <div className="metric-value">10%</div>
                <div className="metric-label">Other</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Performance */}
      <div className="card" style={{ marginTop: '32px' }}>
        <h2 style={{ marginBottom: '24px', fontSize: '1.25rem' }}>
          <TrendingUp size={20} style={{ display: 'inline', marginRight: '8px' }} />
          Content Performance
        </h2>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                <th style={{ textAlign: 'left', padding: '12px 0', fontWeight: '600' }}>Content</th>
                <th style={{ textAlign: 'left', padding: '12px 0', fontWeight: '600' }}>Type</th>
                <th style={{ textAlign: 'left', padding: '12px 0', fontWeight: '600' }}>Views</th>
                <th style={{ textAlign: 'left', padding: '12px 0', fontWeight: '600' }}>Engagement</th>
                <th style={{ textAlign: 'left', padding: '12px 0', fontWeight: '600' }}>Conversions</th>
              </tr>
            </thead>
            <tbody>
              {contentPerformance.map((content) => (
                <tr key={content.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '16px 0' }}>{content.title}</td>
                  <td style={{ padding: '16px 0' }}>
                    <span className="status-badge status-active">{content.type}</span>
                  </td>
                  <td style={{ padding: '16px 0' }}>{content.views.toLocaleString()}</td>
                  <td style={{ padding: '16px 0' }}>{content.engagement}%</td>
                  <td style={{ padding: '16px 0' }}>{content.conversions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Insights;