import { useState } from 'react'
import Header from './components/Navbar/Navbar.jsx'
import Store from './components/Store/Store.jsx'

import './App.css'
import { CartProvider } from './Context/Cart/CartContext.jsx'

function App() {

  return (
    <>
    <CartProvider>
 <Header />
      <Store />
    </CartProvider>
     
    </>
  )
}

export default App
