import React from "react";
import { ArrowRight } from "lucide-react";

const CTASection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* For Students */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-8 md:p-10 h-full flex flex-col">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Looking for Your Dream Engineering College?
              </h3>
              <p className="text-blue-100 mb-8 flex-grow">
                Access thousands of authentic reviews from current students and
                alumni to find the perfect college match for your engineering
                aspirations.
              </p>
              <ul className="text-blue-100 mb-8 space-y-2">
                <li className="flex items-center">
                  <span className="h-5 w-5 rounded-full bg-blue-500 flex items-center justify-center mr-2 text-xs">
                    ✓
                  </span>
                  Compare colleges based on student experiences
                </li>
                <li className="flex items-center">
                  <span className="h-5 w-5 rounded-full bg-blue-500 flex items-center justify-center mr-2 text-xs">
                    ✓
                  </span>
                  Filter by program, location, and specialization
                </li>
                <li className="flex items-center">
                  <span className="h-5 w-5 rounded-full bg-blue-500 flex items-center justify-center mr-2 text-xs">
                    ✓
                  </span>
                  Get insights on campus life, faculty, and more
                </li>
              </ul>
              <button className="bg-white hover:bg-blue-50 text-blue-600 font-medium py-3 px-6 rounded-md transition-colors flex items-center justify-center">
                Start Exploring Colleges
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>

          {/* For Alumni */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden shadow-xl">
            <div className="p-8 md:p-10 h-full flex flex-col">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Are You an Engineering Student or Alumni?
              </h3>
              <p className="text-gray-300 mb-8 flex-grow">
                Share your college experience and help aspiring engineering
                students make informed decisions about their future education
                path.
              </p>
              <ul className="text-gray-300 mb-8 space-y-2">
                <li className="flex items-center">
                  <span className="h-5 w-5 rounded-full bg-gray-600 flex items-center justify-center mr-2 text-xs">
                    ✓
                  </span>
                  Write detailed reviews about your college
                </li>
                <li className="flex items-center">
                  <span className="h-5 w-5 rounded-full bg-gray-600 flex items-center justify-center mr-2 text-xs">
                    ✓
                  </span>
                  Rate academics, campus life, and career opportunities
                </li>
                <li className="flex items-center">
                  <span className="h-5 w-5 rounded-full bg-gray-600 flex items-center justify-center mr-2 text-xs">
                    ✓
                  </span>
                  Answer questions from prospective students
                </li>
              </ul>
              <button className="border-2 border-white hover:bg-white/10 text-white font-medium py-3 px-6 rounded-md transition-all flex items-center justify-center">
                Share Your Experience
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
