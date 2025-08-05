import React, { useState } from 'react';
import { Users, MessageCircle, TrendingUp, Star, Search } from 'lucide-react';

const Partnerships = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const influencers = [
    {
      id: 1,
      name: 'CryptoSage',
      handle: '@cryptosage',
      followers: 25600,
      engagement: 12.8,
      category: 'defi',
      bio: 'DeFi researcher and yield farming expert. Building tools for the next generation.',
      verified: true,
      recentPosts: ['DeFi protocol analysis', 'Yield optimization tips', 'Market insights']
    },
    {
      id: 2,
      name: 'NFTCollector',
      handle: '@nftcollector',
      followers: 18900,
      engagement: 15.2,
      category: 'nft',
      bio: 'Collecting and creating digital art. Sharing insights from the NFT space.',
      verified: true,
      recentPosts: ['New NFT drops', 'Artist spotlights', 'Market trends']
    },
    {
      id: 3,
      name: 'Web3Builder',
      handle: '@web3builder',
      followers: 31200,
      engagement: 9.4,
      category: 'development',
      bio: 'Full-stack developer building the decentralized web. Smart contract auditor.',
      verified: false,
      recentPosts: ['Smart contract tutorials', 'dApp development', 'Security tips']
    },
    {
      id: 4,
      name: 'GameFiExplorer',
      handle: '@gamefiexplorer',
      followers: 14500,
      engagement: 18.6,
      category: 'gaming',
      bio: 'Exploring the intersection of gaming and finance. Play-to-earn enthusiast.',
      verified: true,
      recentPosts: ['GameFi reviews', 'P2E strategies', 'Gaming guild updates']
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'defi', label: 'DeFi' },
    { value: 'nft', label: 'NFTs' },
    { value: 'development', label: 'Development' },
    { value: 'gaming', label: 'Gaming' }
  ];

  const filteredInfluencers = influencers.filter(influencer => {
    const matchesSearch = influencer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         influencer.handle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || influencer.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handlePartnership = (influencerId) => {
    console.log('Initiating partnership with influencer:', influencerId);
    // Handle partnership request
  };

  return (
    <div className="container" style={{ paddingTop: '32px', paddingBottom: '32px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Influencer Partnerships</h1>
        <p style={{ color: '#6b7280' }}>Connect with Farcaster influencers for cross-promotion opportunities</p>
      </div>

      {/* Search and Filters */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <div className="grid grid-2">
          <div className="form-group">
            <label className="form-label">Search Influencers</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input"
                placeholder="Search by name or handle..."
                style={{ paddingLeft: '40px' }}
              />
              <Search size={16} style={{ 
                position: 'absolute', 
                left: '12px', 
                top: '50%', 
                transform: 'translateY(-50%)',
                color: '#6b7280'
              }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="form-input"
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Influencer Grid */}
      <div className="grid grid-2">
        {filteredInfluencers.map(influencer => (
          <div key={influencer.id} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{influencer.name}</h3>
                  {influencer.verified && (
                    <Star size={16} color="#667eea" fill="#667eea" />
                  )}
                </div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>{influencer.handle}</p>
              </div>
              <span className="status-badge status-active" style={{ textTransform: 'capitalize' }}>
                {influencer.category}
              </span>
            </div>

            <p style={{ color: '#374151', marginBottom: '16px', fontSize: '0.875rem' }}>
              {influencer.bio}
            </p>

            <div className="grid grid-3" style={{ marginBottom: '16px' }}>
              <div className="metric">
                <div className="metric-value">{(influencer.followers / 1000).toFixed(1)}K</div>
                <div className="metric-label">
                  <Users size={12} style={{ display: 'inline', marginRight: '2px' }} />
                  Followers
                </div>
              </div>
              <div className="metric">
                <div className="metric-value">{influencer.engagement}%</div>
                <div className="metric-label">
                  <TrendingUp size={12} style={{ display: 'inline', marginRight: '2px' }} />
                  Engagement
                </div>
              </div>
              <div className="metric">
                <div className="metric-value">8.5</div>
                <div className="metric-label">
                  <Star size={12} style={{ display: 'inline', marginRight: '2px' }} />
                  Rating
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <h4 style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '8px' }}>Recent Content</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                {influencer.recentPosts.map((post, index) => (
                  <span 
                    key={index}
                    style={{
                      background: '#f3f4f6',
                      padding: '4px 8px',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      color: '#6b7280'
                    }}
                  >
                    {post}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button 
                className="btn" 
                style={{ flex: 1 }}
                onClick={() => handlePartnership(influencer.id)}
              >
                <MessageCircle size={14} />
                Connect
              </button>
              <button className="btn btn-secondary">
                View Profile
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredInfluencers.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <Users size={48} style={{ margin: '0 auto 16px', color: '#d1d5db' }} />
          <h3 style={{ marginBottom: '8px', color: '#6b7280' }}>No influencers found</h3>
          <p style={{ color: '#9ca3af' }}>Try adjusting your search criteria or category filter.</p>
        </div>
      )}
    </div>
  );
};

export default Partnerships;