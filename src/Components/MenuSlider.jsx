import React from 'react'
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination,  A11y } from 'swiper/modules';
import menudata from '../data/menuslider';
const MenuSlider = (props) => {
   
    const [newdata, setNewdata] = useState(menudata);
  return (
    <div className='max-w-full mx-auto my-10 flex flex-col items-center'>
      <h2 className='sm:text-3xl mx-5 my-2 text-xl font-bold'>Our Exclusives</h2>  
      <div className='w-[96%] px-2 py-4'>
      <Swiper className=''
      modules={[Navigation, Pagination, A11y]}
       navigation
       pagination={{ clickable: true }}
 
      spaceBetween={50}
      slidesPerView={3}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
        breakpoints={{
            640: {
            slidesPerView: 1.5,
            spaceBetween: 20,
            },
            768: {
            slidesPerView: 2.5,
            spaceBetween: 30,
            },
            1024: {
            slidesPerView: 3.5,
            spaceBetween: 40,
            },
        }}
    >
      {newdata.map((item,index)=>(
        <SwiperSlide key={index}>
        <div className='w-[20rem] flex flex-col items-center justify-center gap-2 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 relative'>
            <div className='w-[180px] h-[160px] overflow-hidden rounded-lg'>
                <img className="w-full h-full object-cover" src={item.image && item.image !== "-1" ? item.image : "/img.png"} alt={item.name} onError={(e) => { e.target.src = "/img.png"; }} 
/>                
            </div>
         {index%2===0 && <span className='absolute top-3 right-0 bg-orange-400 text-white p-2 rounded-xl z-1'>33%</span>}
         {index%2!==0 && <span className="absolute top-3 right-0 bg-orange-400 text-white p-2 rounded-xl z-1">25%</span>}

            <div className="text-center text-lg font-bold">{item.name}</div>
            <div className='text-center text-sm font-semibold p-1 bg-gray-200 text-black rounded-lg '>{item.category}</div>
            <div className='flex items-center gap-1 flex-row '>
                <p className='text-center text-md '>${item.price}</p>
                <p className='text-gray-500 text-center text-sm relative line-through top-0.5'>${Math.round(item.price/1.5)}</p>
            </div>
            <button className='bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors duration-300 ' onClick={()=>(props.addToCart(item))}>Add to Cart</button>
             
        </div>
      </SwiperSlide>

        ))}
    
    </Swiper>
    </div>
    </div>
  )
}

export default MenuSlider
