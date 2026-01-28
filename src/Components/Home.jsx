import React, { useState } from 'react'
import './Home.css'
import Body from './Body'

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [location, setLocation] = useState('Hyderabad, Telangana')

  return (
    <div className="home-container">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Swiggy</h1>
          <p className="hero-subtitle">Order food online from your favorite restaurants</p>
          
          {/* Location Display */}
          <div className="location-section">
            <div className="location-card">
              <span className="location-icon">📍</span>
              <div className="location-text">
                <span className="location-label">Delivering to</span>
                <span className="location-name">{location}</span>
              </div>
            </div>
          </div>
          
          {/* Search Bar Section */}
          <div className="search-section">
            <div className="search-container">
              <input
                type="text"
                className="search-input"
                placeholder="Search for restaurants, cuisines, or dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="search-button">
                <span>🔍</span>
              </button>
            </div>
            
            {/* Quick Search Tags */}
            <div className="quick-search-tags">
              <span className="tag">Biryani</span>
              <span className="tag">Burger</span>
              <span className="tag">Pizza</span>
              <span className="tag">Cake</span>
              <span className="tag">Chinese</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Restaurant Cards Section */}
      <Body />
    </div>
  )
}

export default Home