import React from 'react'

import { CartContext } from '../Context/CartContext.js';
import { useContext } from 'react';
import Header from '../Components/Header';
import Navbar from '../Components/Navbar';
import Groceries from '../Components/Groceries';
import MenuSlider from '../Components/MenuSlider';
// import Button from '../Components/Button';

const MenuPage = () => {
   
 const {addToCart}=useContext(CartContext);

  return (
    <div >
       <Header/>
       <Navbar/>
       <MenuSlider addToCart={addToCart}/>
       <Groceries  addToCart={addToCart}/>
       {/* <Button/> */}
    </div>
  )
}

export default MenuPage
