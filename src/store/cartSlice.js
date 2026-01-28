import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: {},
    totalCount: 0,
    favorites: []
  },
  reducers: {
    addToCart: (state, action) => {
      const { itemName, quantity, imageId, price } = action.payload
      if (state.items[itemName]) {
        state.items[itemName].count += quantity
      } else {
        state.items[itemName] = { count: quantity, imageId, price }
      }
      if (state.items[itemName].count <= 0) {
        delete state.items[itemName]
      }
      state.totalCount = Object.values(state.items).reduce((sum, item) => sum + item.count, 0)
    },
    removeFromCart: (state, action) => {
      const { itemName } = action.payload
      delete state.items[itemName]
      state.totalCount = Object.values(state.items).reduce((sum, item) => sum + item.count, 0)
    },
    clearCart: (state) => {
      state.items = {}
      state.totalCount = 0
    },
    toggleFavorite: (state, action) => {
      const { restaurantId } = action.payload
      if (state.favorites.includes(restaurantId)) {
        state.favorites = state.favorites.filter(id => id !== restaurantId)
      } else {
        state.favorites.push(restaurantId)
      }
    }
  }
})

export const { addToCart, removeFromCart, clearCart, toggleFavorite } = cartSlice.actions
export default cartSlice.reducer