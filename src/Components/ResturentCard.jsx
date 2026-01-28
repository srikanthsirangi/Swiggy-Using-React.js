import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite } from '../store/cartSlice'
import './ResturentCard.css'

const ResturentCard = (props) => {
    const {resData}=props;
    const dispatch = useDispatch()
    const favorites = useSelector(state => state.cart.favorites)
    const isFavorite = favorites.includes(resData.id)

    const handleFavoriteClick = (e) => {
        e.preventDefault()
        dispatch(toggleFavorite({ restaurantId: resData.id }))
    }
  return (
    <Link to={`/parms/${resData.id}`} style={{textDecoration: 'none', color: 'inherit'}}>
      <div className='card' style={{border:"1px solid #e0e0e0", minHeight:"320px", width:"200px", margin:"10px", borderRadius:"16px", boxShadow:"0 2px 8px rgba(0,0,0,0.1)", transition:"all 0.3s ease", cursor:"pointer", position:"relative", overflow:"hidden"}} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
          <button 
            className={`favorite-btn ${isFavorite ? 'favorite-active' : ''}`}
            onClick={handleFavoriteClick}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
          {resData.cloudinaryImageId ? (
            <img 
              src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${resData.cloudinaryImageId}`} 
              style={{width:"100%", height:"50%", objectFit:"cover", borderRadius:"16px 16px 0 0"}} 
              alt={resData.name}
              onError={(e) => {
                console.log('Image failed to load for:', resData.name, 'ImageId:', resData.cloudinaryImageId)
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'flex'
              }}
            />
          ) : null}
          <div style={{width:"100%", height:"50%", backgroundColor:"#f0f0f0", alignItems:"center", justifyContent:"center", borderRadius:"16px 16px 0 0", display: resData.cloudinaryImageId ? 'none' : 'flex'}}>
            <span style={{fontSize: '2rem'}}>{resData.name?.slice(0, 2)?.toUpperCase() || '🍽️'}</span>
          </div>
          <div style={{padding: "10px"}}>
            <p style={{margin: "5px 0", fontWeight: "bold", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"}}>{resData.name}</p>
            <p style={{margin: "5px 0", color: "#7e808c", fontSize: "14px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"}}>{resData.cuisines?.join(", ") || 'Various cuisines'}</p>
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", margin: "5px 0"}}>
              <div style={{display: "flex", alignItems: "center", gap: "4px"}}>
                <span style={{background: "#60b246", color: "white", padding: "2px 6px", borderRadius: "4px", fontSize: "12px", fontWeight: "bold", display: "flex", alignItems: "center", gap: "2px"}}>
                  <span>★</span>
                  <span>{resData.avgRating}</span>
                </span>
              </div>
              <p style={{margin: "0", color: "#7e808c", fontSize: "14px"}}>{resData.sla?.deliveryTime || resData.deliveryTime || '30-40'} mins</p>
            </div>
            <p style={{margin: "5px 0", color: "#ff6b35", fontWeight: "bold"}}>
              {resData.costForTwoMessage || resData.costForTwo || 'Price not available'}
            </p>
          </div>
      </div>
    </Link>
  )
}

export default ResturentCard