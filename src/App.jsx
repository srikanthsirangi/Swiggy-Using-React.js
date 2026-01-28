import { Route, Routes, Outlet } from 'react-router-dom'
import './App.css'
import Body from './Components/Body'
import Header from './Components/Header'
import About from './Components/About'
import Contact from './Components/Contact'
import ParmsPage from './Components/ParmsPage'
import { CartProvider } from './context/CartContext'

const AppLayout = () => {
  return (
    <>
      <Header/>
      <Outlet/>
    </>
  )
}

function App() {
  

  return (
   <CartProvider>
     <Routes>
      <Route path='/' element={<AppLayout/>}>
        <Route index element={<Body/>}/>
        <Route path='/About' element={<About/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path="/parms/:id" element={<ParmsPage/>}/>
      </Route>
     </Routes>
   </CartProvider>
  )
}

export default App
