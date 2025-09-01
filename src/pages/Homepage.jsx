import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import HeroSection from '../Components/HeroSection'
import Navbar from '../Components/Navbar'
import WhatWeOffer from '../Components/WhatWeOffer'
import MidSection from '../Components/MidSection'
import WhyChooseUs from '../Components/WhyChooseUs'
import GalleryGrid from '../Components/Gallerygrid'

const Homepage = () => {
  return (
    <div>
      <Header/>
      <Navbar/>
      <HeroSection/>
      <MidSection/>
      <GalleryGrid/>
      <WhatWeOffer/>
      <WhyChooseUs/>
      <Footer/>
    </div>
  )
}

export default Homepage
