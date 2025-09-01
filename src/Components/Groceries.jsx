import React, { useEffect, useState } from 'react';
import { Navigation, Pagination, Scrollbar } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import axios from 'axios';
import 'swiper/css/bundle';

const Groceries = (props) => {
  const [slides, setSlides] = useState([]);

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const response = await axios.get(
          "https://dummyjson.com/products/category/groceries"
        );
        setSlides(response.data.products || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchdata();
  }, []);

  return (
    <section className="max-w-screen-xl mx-auto px-4 py-8">
      <h2 className="text-xl md:text-2xl font-semibold mb-6">Groceries</h2>

      <Swiper
        breakpoints={{
          320: { slidesPerView: 1.1, spaceBetween: 12 },
          640: { slidesPerView: 1.5, spaceBetween: 16 },
          768: { slidesPerView: 2.5, spaceBetween: 20 },
          1024: { slidesPerView: 3.5, spaceBetween: 24 },
        }}
        modules={[Navigation]}
        navigation
        pagination={{ clickable: true }}
        scrollbar={{ draggable: true }}
        className="py-4"
      >
        {slides.map((item) => (
          <SwiperSlide key={item.id} className="h-auto">
            <article className="card flex flex-col h-full">
              <div className="relative">
                {/* preserve aspect ratio for consistent image heights */}
                <div className="aspect-video">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* discount badge */}
                <span className="absolute top-3 left-3 bg-white/90 text-sm px-2 py-1 rounded-md font-medium">
                  -{Math.round(item.discountPercentage)}%
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm md:text-base lg:text-lg font-semibold text-gray-800">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold">₹{item.price}</p>
                    <p className="text-xs text-gray-500 line-through">
                      ₹{Math.round(item.price + (item.price * item.discountPercentage) / 100)}
                    </p>
                  </div>
                  <button className="btn" onClick={(()=>props.addToCart(item))}>Add to Cart</button>
                </div>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Groceries;




// import React, { useEffect } from 'react'
// import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
// import { useState } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import axios from 'axios';
// // Import Swiper styles
// import 'swiper/css/bundle';


// const Groceries = () => {
   
//  const[slides, setSlides] = useState([]);

//     useEffect(()=>{

//      const fetchdata=async()=>{ 
//     const response=await axios.get("https://dummyjson.com/products/category/groceries");
//     console.log(response.data);
//     setSlides(response.data.products);
//     }
//     fetchdata();
//     },[])

//    console.log(slides);

//   return (
//     <div className='w-full '>
//         <div className='px-2 py-4  '>
//           <h2 className='text-lg sm:text-xl font-semibold '>Groceries:</h2>
//        <Swiper className='swiper '
//        breakpoints={
//         { 640: { slidesPerView: 1.5 },
//          768: { slidesPerView: 2.5 },
//          1024: { slidesPerView: 3.5 },
//         }
//        }
//       modules={[Navigation, Pagination, Scrollbar, A11y]}
//       spaceBetween={50}
//     //   slidesPerView={3}
//       navigation
//       pagination={{ clickable: true }}
//       scrollbar={{ draggable: true }}
//       onSwiper={(swiper) => console.log(swiper)}
//       onSlideChange={() => console.log('slide change')}
//     >
//      {slides.map((item,index)=>(
//         <SwiperSlide>
//        <div className='flex  flex-col items-center justify-center border-[1px] py-2' key={item.id}>
//         <div className='p-3 w-[100px] h-[80px] border-[1px] '>
//           <img src={item.thumbnail} alt={item.title} loading='lazy'/>
//         </div>
//         <span className='relative w-[10px] h-[10px] bg-red-500 text-white flex items-center border-radius-[50%] '>{item.discountPercentage*100}</span>
//         <div className='px-2 py-4  '>
//           <h3 className='text-md sm:text-lg  '>{item.title}</h3>
//           <div className='flex flex-row items-center gap-1'>
//             <p className='font-semibold'>Price:{item.price}</p>
//             <p className='text-gray-500 line-through'>{Math.round(item.price+item.price*item.discountPercentage)}</p>
//           </div>
//           <button className='px-5 py-2  bg-orange-500 text-white hover:bg-white hover:text-orange-500 border-[1px] hover:border-orange-500 my-3' >Add To Cart</button>
//         </div>
//        </div>
//        </SwiperSlide>
//      ))}
//     </Swiper>
//     </div>
//     </div>
//   )
// }

// export default Groceries

