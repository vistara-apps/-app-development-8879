import React, { useState } from 'react';
import { Target, Users, DollarSign, Calendar, Send } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Promotion = () => {
  const [campaignData, setCampaignData] = useState({
    name: '',
    description: '',
    budget: '',
    duration: '7',
    targetAudience: 'crypto-enthusiasts'
  });

  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handleInputChange = (e) => {
    setCampaignData({
      ...campaignData,
      [e.target.name]: e.target.value
    });
  };

  const handlePayment = async () => {
    try {
      await createSession();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!paid) {
      handlePayment();
      return;
    }
    // Submit campaign
    console.log('Campaign submitted:', campaignData);
  };

  const targetOptions = [
    { value: 'crypto-enthusiasts', label: 'Crypto Enthusiasts' },
    { value: 'nft-collectors', label: 'NFT Collectors' },
    { value: 'defi-users', label: 'DeFi Users' },
    { value: 'content-creators', label: 'Content Creators' },
    { value: 'tech-early-adopters', label: 'Tech Early Adopters' }
  ];

  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '32px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Create Promotion Campaign</h1>
        <p style={{ color: '#6b7280' }}>Target your ideal audience with AI-powered promotion</p>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 style={{ marginBottom: '24px', fontSize: '1.25rem' }}>
            <Target size={20} style={{ display: 'inline', marginRight: '8px' }} />
            Campaign Details
          </h2>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Campaign Name</label>
              <input
                type="text"
                name="name"
                value={campaignData.name}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter campaign name"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                value={campaignData.description}
                onChange={handleInputChange}
                className="form-input"
                rows="3"
                placeholder="Describe your mini app or content"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Target Audience</label>
              <select
                name="targetAudience"
                value={campaignData.targetAudience}
                onChange={handleInputChange}
                className="form-input"
              >
                {targetOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Budget ($)</label>
                <input
                  type="number"
                  name="budget"
                  value={campaignData.budget}
                  onChange={handleInputChange}
                  className="form-input"
                  placeholder="100"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Duration (days)</label>
                <select
                  name="duration"
                  value={campaignData.duration}
                  onChange={handleInputChange}
                  className="form-input"
                >
                  <option value="3">3 days</option>
                  <option value="7">7 days</option>
                  <option value="14">14 days</option>
                  <option value="30">30 days</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn" style={{ width: '100%' }}>
              <Send size={16} />
              {paid ? 'Launch Campaign' : `Pay $${campaignData.budget || '0'} & Launch`}
            </button>
          </form>
        </div>

        <div className="card">
          <h2 style={{ marginBottom: '24px', fontSize: '1.25rem' }}>
            <Users size={20} style={{ display: 'inline', marginRight: '8px' }} />
            Targeting Preview
          </h2>
          
          <div style={{ marginBottom: '24px' }}>
            <div className="metric">
              <div className="metric-value">2,340</div>
              <div className="metric-label">Potential Reach</div>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '12px', fontSize: '1rem' }}>Audience Insights</h3>
            <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px' }}>
              <div style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>Active Users</span>
                  <span>85%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '85%' }}></div>
                </div>
              </div>
              
              <div style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>Engagement Rate</span>
                  <span>12%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '12%' }}></div>
                </div>
              </div>
              
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>Conversion Potential</span>
                  <span>6.8%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: '68%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 style={{ marginBottom: '12px', fontSize: '1rem' }}>Estimated Results</h3>
            <div className="grid grid-2">
              <div className="metric">
                <div className="metric-value">340</div>
                <div className="metric-label">Expected Clicks</div>
              </div>
              <div className="metric">
                <div className="metric-value">23</div>
                <div className="metric-label">Expected Conversions</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Promotion;