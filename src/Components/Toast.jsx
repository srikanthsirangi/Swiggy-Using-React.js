import React from 'react'

const Toast = ({ message, type, onClose }) => {
  if (!message) return null
  
  return (
    <div 
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        background: '#60b246',
        color: 'white',
        padding: '12px 20px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
        zIndex: 99999,
        fontSize: '14px',
        fontWeight: '500',
        minWidth: '250px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      <span>{message}</span>
      <button 
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          color: 'white',
          fontSize: '18px',
          cursor: 'pointer',
          marginLeft: '10px'
        }}
      >
        ×
      </button>
    </div>
  )
}

export default Toast