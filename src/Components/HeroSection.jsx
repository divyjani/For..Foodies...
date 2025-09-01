import React from "react";

const HeroSection = () => {
  return (
   
    <section className="relative max-w-full overflow-x-hidden h-[80vh] flex items-center justify-center mb-10">
      {/* Background image */}
      <img
        src="/Homepageimg.jpg"
        alt="Delicious food"
        className="w-full h-full object-cover absolute inset-0 z-0"
      />
      {/* Overlay for darkness & better readability */}
      <div className="absolute inset-0 bg-zinc-800/40 z-10" />

      {/* Content Centered */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center text-white px-4">
        <h3 className="text-lg sm:text-2xl mb-2 font-light tracking-widest">
          Welcome to
        </h3>
        {/* <h1 className="text-3xl sm:text-5xl font-bold mb-4">
          THE HALIA
        </h1> */}
        <h2 className="text-3xl sm:text-2xl mb-4 font-semibold italic">
          For... Foodies...
        </h2>
        <p className="text-gray-200 mb-2 text-base sm:text-lg">
          Where you can find your favourite food
        </p>
        <p className="text-gray-300 mb-6">
          We are here to serve you the best
        </p>
        {/* Trendy horizontal line as decor */}
        <div className="w-16 h-1 bg-orange-400 rounded mb-6" />
        
        {/* Reserve Button */}
        <button className="bg-orange-500 text-white px-6 py-2 rounded-full font-semibold text-lg hover:bg-orange-600 transition">
          RESERVE A TABLE
        </button>
      </div>
    
      {/* <div className="w-full h-[5vh]"> */}
               {/* </div> */}
    </section>
      
  );
};

export default HeroSection;
