import React from 'react'
import './About.css'

const About = () => {
  return (
    <div className="about-container">
      <div className="about-header">
        <h1>About Swiggy Clone</h1>
        <p>Delivering happiness, one meal at a time</p>
      </div>
      
      <div className="about-content">
        <div className="about-section">
          <div className="about-card">
            <div className="card-icon">🍽️</div>
            <h3>Our Mission</h3>
            <p>To make food ordering simple, fast, and delightful for everyone. We connect you with your favorite restaurants and deliver fresh meals right to your doorstep.</p>
          </div>
          
          <div className="about-card">
            <div className="card-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Lightning-fast delivery within 30-45 minutes. Our delivery partners ensure your food reaches you hot and fresh, exactly when you need it.</p>
          </div>
          
          <div className="about-card">
            <div className="card-icon">⭐</div>
            <h3>Quality Assured</h3>
            <p>We partner with top-rated restaurants and maintain strict quality standards. Every meal is prepared with care and delivered with love.</p>
          </div>
        </div>
        
        <div className="stats-section">
          <div className="stat-item">
            <h2>1000+</h2>
            <p>Restaurants</p>
          </div>
          <div className="stat-item">
            <h2>50K+</h2>
            <p>Happy Customers</p>
          </div>
          <div className="stat-item">
            <h2>100K+</h2>
            <p>Orders Delivered</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About