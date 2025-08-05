import React from 'react';
import { Zap, Target, Users, BarChart3, TrendingUp } from 'lucide-react';

const Landing = ({ setIsAuthenticated }) => {
  const features = [
    {
      icon: Target,
      title: 'Targeted Content Promotion',
      description: 'Reach your ideal audience with AI-powered intent analysis and smart targeting.'
    },
    {
      icon: Users,
      title: 'Influencer Partnerships',
      description: 'Connect with relevant influencers for cross-promotion opportunities.'
    },
    {
      icon: BarChart3,
      title: 'Audience Insights',
      description: 'Understand your audience with detailed demographics and engagement analytics.'
    },
    {
      icon: TrendingUp,
      title: 'Performance Tracking',
      description: 'Monitor views, engagement, and conversions to optimize your strategy.'
    }
  ];

  return (
    <div>
      <section className="hero">
        <div className="container">
          <h1>Amplify Your Farcaster Content</h1>
          <p>
            Boost your reach with intent-based promotion and data-driven insights
          </p>
          <button 
            className="btn" 
            style={{ fontSize: '1.125rem', padding: '16px 32px' }}
            onClick={() => setIsAuthenticated(true)}
            aria-label="Get started with Farcaster Booster"
          >
            <Zap size={20} aria-hidden="true" />
            Get Started
          </button>
        </div>
      </section>

      <section style={{ padding: '80px 0', background: 'rgba(255, 255, 255, 0.95)' }}>
        <div className="container">
          <div className="grid grid-2" style={{ gap: '48px' }}>
            {features.map(({ icon: Icon, title, description }, index) => (
              <div key={index} className="card" style={{ textAlign: 'center' }}>
                <div style={{ 
                  width: '64px', 
                  height: '64px', 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px'
                }}>
                  <Icon size={32} color="white" />
                </div>
                <h3 style={{ marginBottom: '16px', fontSize: '1.25rem' }}>{title}</h3>
                <p style={{ color: '#6b7280' }}>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="card" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '16px', fontSize: '2rem' }}>Ready to Boost Your Reach?</h2>
            <p style={{ marginBottom: '32px', color: '#6b7280' }}>
              Join creators who are already amplifying their Farcaster content with targeted promotion.
            </p>
            <button 
              className="btn" 
              style={{ fontSize: '1.125rem', padding: '16px 32px' }}
              onClick={() => setIsAuthenticated(true)}
              aria-label="Start your first campaign"
            >
              Start Your Campaign
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
