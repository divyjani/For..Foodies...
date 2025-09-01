// WhatWeOffer.jsx
import React from "react";
import offers from "../data/offersgrid4.js"; // as above

const WhatWeOffer = () => {
  return (
    <div className="w-full flex flex-col items-center py-12 bg-white">
      {/* Outer container for centering and padding */}
      <div className="max-w-7xl w-full px-4">
        <h2 className="text-3xl font-bold text-center mb-10">What We Offer</h2>
        {/* Responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-white rounded-xl shadow-md flex flex-col items-center p-6 transition hover:-translate-y-2 hover:shadow-xl duration-200"
            >
              <img
                src={offer.image}
                alt={offer.title}
                className="w-20 h-20 object-cover mb-4 rounded-full border-4 border-orange-100"
              />
              <h3 className="text-xl font-semibold mb-2 text-orange-700">{offer.title}</h3>
              <p className="text-gray-600 text-center">{offer.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatWeOffer;
