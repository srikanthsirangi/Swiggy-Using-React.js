import React from 'react'
import './Shimmer.css'

const Shimmer = () => {
  return (
    <div className="shimmer-container">
      <div className="filter-shimmer">
        <div className="shimmer-input"></div>
        <div className="shimmer-btn"></div>
        <div className="shimmer-btn"></div>
        <div className="shimmer-btn"></div>
      </div>
      <div className="cards-shimmer">
        {Array(12).fill(0).map((_, index) => (
          <div key={index} className="shimmer-card">
            <div className="shimmer-img"></div>
            <div className="shimmer-text"></div>
            <div className="shimmer-text short"></div>
            <div className="shimmer-text shorter"></div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Shimmer