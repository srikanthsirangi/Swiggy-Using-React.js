# 🍽️ Swiggy Clone - Food Delivery App

A modern, responsive food delivery application built with React and Redux Toolkit, replicating Swiggy's user interface and functionality with advanced features.

## ✨ Features

### 🏠 **Core Functionality**
- **Restaurant Browsing**: View restaurants with ratings, cuisines, delivery time, and pricing
- **Advanced Search & Filter**: Search restaurants by name and filter by top ratings (4.5+)
- **Menu Navigation**: Browse restaurant menus with collapsible accordion categories
- **Shopping Cart**: Add/remove items with Redux state management and persistent cart
- **Location Display**: Shows current delivery location with glass-morphism design

### 🎨 **UI/UX Enhancements**
- **Shimmer Loading**: Professional skeleton screens while data loads
- **Toast Notifications**: "Item added to cart" success messages
- **Empty Cart State**: Beautiful empty state with call-to-action
- **Favorites System**: Heart icon to save favorite restaurants
- **Hover Animations**: Scale effects and smooth transitions
- **Swiggy-style Rating Badges**: Green rating badges matching original design

### 📱 **Responsive Design**
- **Mobile-First**: Optimized for all screen sizes (360px to 1400px+)
- **Adaptive Layouts**: Cards, navigation, and forms adjust to screen size
- **Touch-Friendly**: Larger buttons and touch targets on mobile
- **Progressive Enhancement**: Features scale based on device capabilities

### 🔧 **Technical Features**
- **Redux Toolkit**: Centralized state management for cart and favorites
- **Custom Hooks**: useOnlineStatus for network detection
- **Error Handling**: Graceful API error handling with fallbacks
- **Loading States**: Multiple loading states for better UX
- **Route Protection**: Dynamic routing with useParams

### 📄 **Additional Pages**
- **Professional About Page**: Mission, features, and company stats
- **Contact Page**: Working contact form with validation and info cards
- **404 Handling**: Proper error states for missing data

## 🛠️ Tech Stack

- **Frontend**: React 19, React Router DOM 7
- **State Management**: Redux Toolkit
- **Styling**: CSS3, Bootstrap 5, Custom CSS
- **Build Tool**: Vite
- **API**: Namaste Dev Restaurant API
- **Icons**: Emoji-based icons for cross-platform compatibility

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd swiggy-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 📱 App Structure

```
src/
├── Components/
│   ├── Header.jsx          # Navigation with cart dropdown
│   ├── Home.jsx           # Landing page with hero section
│   ├── Body.jsx           # Restaurant listings with filters
│   ├── ResturentCard.jsx  # Individual restaurant cards
│   ├── ParmsPage.jsx      # Restaurant menu page
│   ├── Shimmer.jsx        # Loading skeleton screens
│   ├── Toast.jsx          # Notification component
│   ├── About.jsx          # About page with company info
│   └── Contact.jsx        # Contact form and info
├── store/
│   ├── store.js           # Redux store configuration
│   ├── cartSlice.js       # Cart and favorites state
│   └── userSlice.js       # User preferences
├── hooks/
│   └── useOnlineStatus.js # Network status detection
└── context/
    └── CartContext.jsx    # Legacy context (replaced by Redux)
```

## 🎯 Key Features Showcase

### 🛒 **Smart Cart System**
- Add/remove items with quantity controls
- Persistent cart state across navigation
- Visual cart dropdown with item images
- Empty cart state with engaging message
- Clear all functionality

### ❤️ **Favorites System**
- Toggle favorite restaurants with heart icon
- Visual feedback (🤍 → ❤️)
- Persistent favorites using Redux

### 🔔 **Toast Notifications**
- Success messages for cart actions
- Auto-dismiss after 3 seconds
- Smooth slide-in animations
- Mobile-responsive positioning

### 📱 **Responsive Excellence**
- **Desktop**: Full-featured experience with hover effects
- **Tablet**: Optimized layouts with touch-friendly controls
- **Mobile**: Streamlined interface with essential features
- **Small Mobile**: Compact design for 360px+ screens

## 🎨 Design Highlights

- **Swiggy Brand Colors**: Authentic orange (#ff6b35) and green (#60b246)
- **Modern Cards**: Rounded corners, shadows, and hover effects
- **Professional Typography**: Consistent font weights and sizes
- **Micro-interactions**: Button animations and state changes
- **Glass-morphism**: Modern blur effects on location card

## 🔍 Performance Optimizations

- **Lazy Loading**: Components load as needed
- **Optimized Images**: Proper image sizing and fallbacks
- **Efficient State**: Redux Toolkit for minimal re-renders
- **Error Boundaries**: Graceful error handling
- **Loading States**: Prevent layout shifts with skeletons

## 🎯 Key Learnings

- **React Ecosystem**: Hooks, Context, Router, and modern patterns
- **State Management**: Redux Toolkit best practices
- **Responsive Design**: Mobile-first CSS and media queries
- **API Integration**: Error handling and loading states
- **User Experience**: Micro-interactions and feedback systems
- **Modern CSS**: Flexbox, Grid, animations, and effects

## 🔗 Live Demo

[Add your deployed link here]

## 📸 Screenshots

*Add screenshots of:*
- Home page with restaurant cards
- Restaurant menu with cart functionality
- Mobile responsive design
- Cart dropdown and favorites
- About and Contact pages

---

**Built with ❤️ using React & Redux**

*A complete food delivery application showcasing modern web development practices and user-centered design.*