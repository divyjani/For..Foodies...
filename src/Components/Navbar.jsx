import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full h-[11vh] flex justify-between text-lg items-center text-black border-[1px] border-b-gray-400 text-shadow-gray-400 shadow-md font-semibold px-4 italic'>
      <div className='flex items-center justify-center'>
        <div className='w-[50px] h-[50px] flex items-center'>
          <img className='w-full h-full object-cover rounded-[50%]' src="/Homepageimg.jpg" alt='logo'/>
        </div>    
        <p className='italic text-lg font-semibold font-sans ml-6'>For..Foodies...</p>
      </div>  
      <nav className="flex px-4 py-2 text-xl font-medium">
        <ul className='flex items-center justify-center gap-6'>
          <li><a href="/">Home</a></li>
          <li><a href="/menu">Menu</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/cart">Cart</a></li>
        </ul>
        <ul className='flex items-center justify-center pl-6 gap-6'>
          <li><a href="/login">Login</a></li>
          <li><a href="/signup">Register</a></li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
