import React from 'react'
import './Header.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import useOnlineStatus from '../hooks/useOnlineStatus';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../store/cartSlice';

const Header = () => {
    const [Login,setLogin]=useState(false);
    const [showCartDropdown, setShowCartDropdown] = useState(false);
    const isOnline = useOnlineStatus();
    const { items, totalCount } = useSelector(state => state.cart);
    const username = useSelector(state => state.user.username);
    const dispatch = useDispatch();

  return (
    <div className='header-section'>
        <img src="https://play-lh.googleusercontent.com/ymXDmYihTOzgPDddKSvZRKzXkboAapBF2yoFIeQBaWSAJmC9IUpSPKgvfaAgS5yFxQ" className='img-1'/>
        <div className='Component-Data'>
            <ul>
               <li><Link to="/" style={{textDecoration: 'none', color: 'inherit'}}>Home</Link></li>
                <li> <Link to="/About" style={{textDecoration: 'none', color: 'inherit'}}>About</Link></li>
                <li> <Link to ="/contact" style={{textDecoration: 'none', color: 'inherit'}}>Contact</Link></li>
                <li 
                    className='cart-item'
                    onMouseEnter={() => setShowCartDropdown(true)}
                    onMouseLeave={() => setShowCartDropdown(false)}
                >
                    <Link to="" style={{textDecoration: 'none', color: 'inherit'}}>
                        Cart ({totalCount})
                    </Link>
                    {showCartDropdown && (
                        <div className='cart-dropdown'>
                            {totalCount > 0 ? (
                                <>
                                    <div className='cart-header'>
                                        <span>Cart Items</span>
                                        <button onClick={() => dispatch(clearCart())} className='clear-btn'>Clear All</button>
                                    </div>
                                    {Object.entries(items).map(([itemName, item]) => (
                                        <div key={itemName} className='cart-item-row'>
                                            <div className='item-info'>
                                                {item.imageId ? (
                                                    <img 
                                                        src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_50,h_50,c_fit/${item.imageId}`}
                                                        className='cart-item-img'
                                                        alt={itemName}
                                                    />
                                                ) : (
                                                    <div className='cart-item-placeholder'>{itemName.slice(0,2).toUpperCase()}</div>
                                                )}
                                                <div className='item-details'>
                                                    <span className='item-name'>{itemName}</span>
                                                    <span className='item-price'>₹{item.price ? item.price / 100 : 'N/A'}</span>
                                                </div>
                                            </div>
                                            <div className='item-actions'>
                                                <span className='item-count'>x{item.count}</span>
                                                <button 
                                                    onClick={() => dispatch(removeFromCart({ itemName }))}
                                                    className='remove-btn'
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </>
                            ) : (
                                <div className='empty-cart'>
                                    <div className='empty-cart-icon'>🛍️</div>
                                    <div className='empty-cart-text'>Your cart is empty</div>
                                    <div className='empty-cart-subtext'>Add items to get started</div>
                                </div>
                            )}
                        </div>
                    )}
                </li>
            </ul>
        </div>

        <div className='header-right'>
            <div className='user-info'>
                <span className='username'>Hi, {username}</span>
            </div>
            <div className='status-indicator'>
                <span className={`status-dot ${isOnline ? 'online' : 'offline'}`}></span>
                <span className='status-text'>{isOnline ? 'Online' : 'Offline'}</span>
            </div>
            {
                Login?<button className='button-Login' onClick={()=>setLogin(false)}>Logout</button>:<button className='button-Login' onClick={()=>setLogin(true)}>Login</button>
            }  
        </div>
    </div>
  )
}
export default Header