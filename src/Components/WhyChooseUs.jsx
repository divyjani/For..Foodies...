import React from 'react';
import { Star, Users, Clock, Award, Heart, ChefHat } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <ChefHat className="w-8 h-8" />,
      title: "Expert Chefs",
      description: "Our experienced chefs craft each dish with passion and precision, bringing you authentic flavors from around the world."
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Premium Quality",
      description: "We source only the finest ingredients to ensure every meal meets our high standards of excellence and taste."
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Fresh Daily",
      description: "All our dishes are prepared fresh daily with no compromise on quality, ensuring maximum flavor and nutrition."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Perfect Ambiance",
      description: "Enjoy your meals in our carefully designed space that creates the perfect atmosphere for every occasion."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Award Winning",
      description: "Recognized for our exceptional service and culinary excellence by food critics and customers alike."
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Made with Love",
      description: "Every dish is prepared with care and attention to detail, ensuring a memorable dining experience."
    }
  ];

  return (
    <section className="w-full py-16 px-4 bg-gradient-to-b from-white to-orange-50 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-serif">
            Why Choose <span className="text-orange-500 italic">For... Foodies...</span>
          </h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed italic">
            Discover what makes us the preferred choice for food lovers seeking exceptional culinary experiences
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-orange-100"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {feature.icon}
                </div>
              </div>

              {/* Content */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-orange-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              {/* Decorative Element */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-orange-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl p-12 text-white relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-32 h-32 rounded-full bg-white transform -translate-x-16 -translate-y-16"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 rounded-full bg-white transform translate-x-20 translate-y-20"></div>
          </div>

          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4 font-serif">
              Ready to Experience the Difference?
            </h3>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands of satisfied customers who have made us their favorite dining destination
            </p>
            <button className="bg-white text-orange-600 font-bold py-4 px-8 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg text-lg">
              RESERVE A TABLE
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .group {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }

        @media (max-width: 768px) {
          .group {
            animation-delay: 0s !important;
          }
        }
      `}</style>
    </section>
  );
};

export default WhyChooseUs;