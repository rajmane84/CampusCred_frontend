import React from "react";
import { Search } from "lucide-react";

const Hero: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center opacity-20"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="md:w-2/3">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-in">
            Find Your Perfect Engineering College
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-2xl">
            Real reviews from real students. Make informed decisions with
            insights from alumni and current students.
          </p>
          <div className="relative max-w-xl">
            <div className="flex items-center bg-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl">
              <input
                type="text"
                placeholder="Search for colleges, courses, or specializations..."
                className="w-full px-4 py-3 text-gray-800 focus:outline-none"
              />
              <button className="bg-blue-600 hover:bg-blue-700 transition-colors p-3 text-white">
                <Search className="h-6 w-6" />
              </button>
            </div>
            <p className="text-blue-200 mt-3 text-sm">
              Popular: MIT, Stanford, Georgia Tech, UC Berkeley, Caltech
            </p>
          </div>
          <div className="mt-12 flex flex-wrap gap-4 items-center">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <img
                  key={i}
                  className="inline-block h-10 w-10 rounded-full ring-2 ring-white"
                  src={`https://randomuser.me/api/portraits/men/${i + 20}.jpg`}
                  alt={`User ${i}`}
                />
              ))}
            </div>
            <p className="text-blue-100">
              <span className="font-bold">10,000+</span> students helped in
              finding their dream college
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default Hero;
