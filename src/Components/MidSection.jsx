import React from 'react'

const MidSection = () => {
  return (
    <div className='w-full flex flex-col items-center justify-center py-8'>
        <div className='w-full flex flex-col items-center justify-center opacity-0 animate-fade-in -bg-linear-270 rounded-lg border-0 border-orange-50 py-4'>
        <h2 className=' text-3xl md:text-4xl font-semibold text-gray-800 transition-colors duration-300 mx-4 hover:text-amber-600 italic'> Something Special For Our Special Ones </h2>
        <p className='text-xl font-light italic text-gray-600 mb-2 '> With Added Uniqueness & Prestige ,You would love to try these dishes   </p>
        </div>
                
        <div className='w-[90%] md:w-[70%] lg:w-[60%] grid grid-cols-1 md:grid-cols-2 gap-0 border-[1px] border-gray-300 shadow-lg shadow-gray-200 rounded-lg overflow-hidden opacity-0 animate-slide-up transform hover:scale-[1.02] hover:shadow-xl transition-all duration-500  '>
         
         <div className='flex items-center justify-center px-4 py-6 bg-amber-600 transition-all duration-500 hover:bg-amber-700'>
            <div className='w-[200px] h-[200px] md:w-[240px] md:h-[240px] group'>
                <img className='w-full h-full object-cover rounded-full shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-2xl'  src='/Multicuisine.jpg' alt='Multi Cuisine Dish'/>
            </div>
         </div>

         <div className='flex flex-col items-center justify-center p-7 bg-orange-100 text-orange-700 font-serif border-l-0 md:border-l-[1px] border-t-[1px] md:border-t-0 border-orange-200 shadow-md shadow-orange-50 transition-all duration-500 hover:bg-orange-50'>
            <h1 className='text-2xl md:text-3xl italic text-black font-semibold mb-3 text-center transition-all duration-300 hover:text-orange-800 transform hover:scale-105'> The Multi Cuisine </h1>
            <p className='text-sm md:text-base text-center mb-4 leading-relaxed transition-all duration-300 hover:text-orange-800'>This dish consists of multiple veggies. A perfect blend of flavors and spices that creates an amazing culinary experience with the best combinations of ingredients.</p>
            <p className='text-sm font-light italic transition-all duration-300 hover:text-orange-800'> Made by One of Best Chefs</p>
         </div>
        
        </div>
    </div>

    
  )
}

export default MidSection

{/* <style jsx>{`
  @keyframes fade-in {
    0% {
      opacity: 0;
      transform: translateY(-20px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes slide-up {
    0% {
      opacity: 0;
      transform: translateY(30px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  .animate-fade-in {
    animation: fade-in 0.8s ease-out forwards;
  }
  
  .animate-slide-up {
    animation: slide-up 0.8s ease-out 0.3s forwards;
  }
`}</style>
 */}



// import React from 'react'

// const MidSection = () => {
//   return (
//     <div className='w-full flex flex-col items-center justify-center '>
//         <div className='flex flex-col items-center justify-center'>
//         <h2 className='text-2xl font-semibold'> Special Recipes </h2>
//         <p className='text-xl font-light'> You would love to try </p>
//         </div>
       
//         <div className='w-[60%] grid grid-cols-2 gap-2 border-[1px] border-gray-400 shadow-md shadow-gray-50 rounded-lg'>
//          <div className='flex items-center justify-center px-4 py-6 bg-amber-600'>
//         <div className='w-[240px] h-[240px]'>
//             <img className='w-full h-full object-contain rounded-[50%]'  src='/Multicuisine.jpg' alt=''/>
//         </div>
//         </div>

//         <div className='flex flex-col items-center justify-center p-7 bg-orange-100 text-orange-700 font-serif border-[1px] border-orange-200 shadow-md shadow-orange-50'>
//             <h1 className='text-3xl italic text-black font-semibold'> The Multi Cuisine Dish</h1>
//             <p className='flex flex-wrap'>This dish consists of multiple veggies ,How we would be going an process , write a bit meaningful as It will better also use good combinations </p>
//             <p className='text-light '> Made by One of Best Chefs</p>
//         </div>

//       </div>
//     </div>
//   )
// }

// export default MidSection
