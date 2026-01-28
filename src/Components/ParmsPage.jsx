import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../store/cartSlice'
import Toast from './Toast'

const ParmsPage = () => {
    const [ParmsData, SetParmsData] = useState([])
    const [openCategories, setOpenCategories] = useState({})
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [toast, setToast] = useState(null)
    const { id } = useParams()
    const dispatch = useDispatch()
    const cartItems = useSelector(state => state.cart.items)

    const showToast = (message, type = 'success') => {
        setToast({ message, type })
        setTimeout(() => setToast(null), 3000)
    }

    const handleAddToCart = (itemName, quantity, imageId, price) => {
        console.log('handleAddToCart called:', { itemName, quantity })
        dispatch(addToCart({ itemName, quantity, imageId, price }))
        if (quantity > 0) {
            console.log('Showing toast for:', itemName)
            showToast(`${itemName} added to cart!`)
        } else {
            showToast(`${itemName} removed from cart!`)
        }
    }

    const toggleCategory = (categoryIndex) => {
        setOpenCategories(prev => {
            const newState = {}
            newState[categoryIndex] = !prev[categoryIndex]
            return newState
        })
    }

    useEffect(() => {
        const parmsData = async () => {
            try {
                setLoading(true)
                const Data = await fetch(`https://namastedev.com/api/v1/listRestaurantMenu/${id}`)
                const res = await Data.json()
                console.log('API Response:', res)
                SetParmsData(res.data)
                setError(null)
            } catch (err) {
                console.error('Error fetching menu:', err)
                setError('Failed to load menu')
            } finally {
                setLoading(false)
            }
        }
        parmsData()
    }, [id])

    if (loading) {
        return (
            <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh'}}>
                <h2 style={{color: '#ff6b35'}}>Loading Menu...</h2>
            </div>
        )
    }

    if (error) {
        return (
            <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh'}}>
                <h2 style={{color: '#ff4444'}}>{error}</h2>
            </div>
        )
    }

    const { name } = ParmsData?.cards?.[2]?.card?.card?.info || {}
    const menuCategories = ParmsData?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(card => card?.card?.card?.itemCards) || []

    if (!name && menuCategories.length === 0) {
        return (
            <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh'}}>
                <h2 style={{color: '#666'}}>No menu data available</h2>
            </div>
        )
    }

    return (
        <>
            {toast && (
                <Toast 
                    message={toast.message} 
                    type={toast.type} 
                    onClose={() => setToast(null)} 
                />
            )}
            <style jsx>{`
                .restaurant-header {
                    background: white;
                    color: #3d4152;
                    padding: 2rem 0;
                    text-align: center;
                    margin-bottom: 2rem;
                    border-bottom: 1px solid #f0f0f0;
                }
                .category-header {
                    cursor: pointer;
                    padding: 1.5rem 0;
                    border-bottom: 12px solid #f0f0f0;
                    transition: color 0.3s ease;
                    background: white;
                    margin-bottom: 0;
                }
                .category-header:hover {
                    color: #ff6b35;
                }
                .menu-item-card {
                    transition: all 0.3s ease;
                    border: none;
                    border-bottom: 1px solid #f0f0f0;
                    border-radius: 0;
                    background: white;
                    padding: 1.5rem 0;
                    min-height: 120px;
                }
                .menu-item-card:hover {
                    background: #fafafa;
                }
                .category-content {
                    max-height: 0;
                    overflow: hidden;
                    transition: max-height 0.3s ease-out;
                }
                .category-content.open {
                    max-height: 2000px;
                    transition: max-height 0.5s ease-in;
                }
                .item-image {
                    width: 144px;
                    height: 144px;
                    object-fit: cover;
                    border-radius: 12px;
                }
                .item-placeholder {
                    width: 144px;
                    height: 144px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 24px;
                    font-weight: bold;
                    color: #666;
                }
                @media (max-width: 768px) {
                    .item-image {
                        width: 100px;
                        height: 100px;
                    }
                    .item-placeholder {
                        width: 100px;
                        height: 100px;
                        font-size: 18px;
                    }
                    .count-controls {
                        bottom: -8px;
                        padding: 6px 10px;
                    }
                    .count-btn {
                        width: 20px;
                        height: 20px;
                        font-size: 12px;
                    }
                    .item-name {
                        font-size: 16px;
                    }
                    .item-price {
                        font-size: 14px;
                    }
                    .category-title {
                        font-size: 18px;
                    }
                }
                .count-controls {
                    position: absolute;
                    bottom: -10px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: white;
                    border-radius: 8px;
                    padding: 8px 12px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    border: 1px solid #e0e0e0;
                }
                .count-btn {
                    width: 24px;
                    height: 24px;
                    border-radius: 4px;
                    border: none;
                    font-weight: bold;
                    font-size: 14px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }
                .count-btn:hover {
                    transform: scale(1.1);
                }
                .count-btn.minus {
                    background: #ff6b35;
                    color: white;
                }
                .count-btn.plus {
                    background: #60b246;
                    color: white;
                }
                .count-btn:disabled {
                    background: #ccc;
                    cursor: not-allowed;
                    transform: none;
                }
                .toggle-arrow {
                    font-size: 1.2rem;
                    font-weight: bold;
                    color: #666;
                    transition: transform 0.3s ease;
                }
                .item-description {
                    color: #7e808c;
                    font-size: 14px;
                    line-height: 1.4;
                    margin: 8px 0;
                }
                .item-price {
                    color: #3d4152;
                    font-weight: 600;
                    font-size: 16px;
                }
                .category-title {
                    color: #3d4152;
                    font-weight: 700;
                    font-size: 20px;
                }
                .item-name {
                    color: #3d4152;
                    font-weight: 600;
                    font-size: 18px;
                    margin-bottom: 8px;
                }
            `}</style>

            <div className="restaurant-header">
                <div className="container">
                    <h1 className="display-4 fw-bold mb-0">{name}</h1>
                </div>
            </div>

            <div className="container">
                {menuCategories.map((category, categoryIndex) => {
                    const categoryTitle = category?.card?.card?.title
                    const itemCards = category?.card?.card?.itemCards || []

                    return (
                        <div key={categoryIndex} className="mb-5">
                            <div 
                                className="category-header d-flex justify-content-between align-items-center"
                                onClick={() => toggleCategory(categoryIndex)}
                            >
                                <h2 className="category-title mb-0">{categoryTitle}</h2>
                                <span className="toggle-arrow">
                                    {openCategories[categoryIndex] ? '⌄' : '⌃'}
                                </span>
                            </div>

                            {openCategories[categoryIndex] && (
                                <div className={`category-content ${openCategories[categoryIndex] ? 'open' : ''}`}>
                                    {itemCards.map((item, index) => {
                                        const { name: itemName, price, description, imageId } = item?.card?.info || {}
                                        const colors = ['bg-danger-subtle', 'bg-primary-subtle', 'bg-success-subtle', 'bg-warning-subtle', 'bg-info-subtle', 'bg-secondary-subtle']
                                        const bgColor = colors[index % colors.length]

                                        return (
                                            <div key={index} className="menu-item-card">
                                                <div className="container">
                                                    <div className="row align-items-center">
                                                        <div className="col-lg-8 col-md-7 col-12">
                                                            <div className="py-2">
                                                                <h5 className="item-name">{itemName}</h5>
                                                                <p className="item-price mb-1">₹{price ? price / 100 : 'N/A'}</p>
                                                                <p className="item-description d-none d-md-block" style={{maxHeight: '40px', overflow: 'hidden'}}>
                                                                    {description ? description.slice(0, 80) + (description.length > 80 ? '...' : '') : 'No description available'}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <div className="col-lg-4 col-md-5 col-12">
                                                            <div className="position-relative d-flex justify-content-center justify-content-md-end py-2">
                                                                {imageId ? (
                                                                    <img
                                                                        src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${imageId}`}
                                                                        className="item-image"
                                                                        alt={itemName}
                                                                        onError={(e) => {
                                                                            e.target.style.display = 'none'
                                                                            e.target.nextSibling.style.display = 'flex'
                                                                        }}
                                                                    />
                                                                ) : null}
                                                                <div
                                                                    className={`item-placeholder ${bgColor} ${imageId ? 'd-none' : 'd-flex'}`}
                                                                >
                                                                    {itemName?.slice(0, 2)?.toUpperCase() || "🍽️"}
                                                                </div>
                                                                <div className="count-controls d-flex align-items-center">
                                                                    <button
                                                                        onClick={() => handleAddToCart(itemName, -1, imageId, price)}
                                                                        className="count-btn minus"
                                                                        disabled={!cartItems[itemName]}
                                                                    >
                                                                        -
                                                                    </button>
                                                                    <span className="mx-2 fw-bold text-dark">{cartItems[itemName]?.count || 0}</span>
                                                                    <button
                                                                        onClick={() => handleAddToCart(itemName, 1, imageId, price)}
                                                                        className="count-btn plus"
                                                                    >
                                                                        +
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
        </>
    )
}

export default ParmsPage