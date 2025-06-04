import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface TestimonialProps {
  quote: string;
  name: string;
  role: string;
  image: string;
  college: string;
  decision: string;
}

const Testimonials: React.FC = () => {
  const testimonials: TestimonialProps[] = [
    {
      quote:
        "CampusInsight helped me find the perfect engineering program for my interests. The reviews from current students were invaluable in making my decision.",
      name: "Sarah Johnson",
      role: "Freshman",
      image: "https://randomuser.me/api/portraits/women/32.jpg",
      college: "Georgia Tech",
      decision: "Chose over MIT and UC Berkeley",
    },
    {
      quote:
        "As a first-generation college student, I had no idea what to expect. The detailed reviews on campus culture and support systems helped me find a university where I could thrive.",
      name: "Michael Chen",
      role: "Sophomore",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      college: "University of Michigan",
      decision: "Chose over Cornell and Purdue",
    },
    {
      quote:
        "Reading about alumni career outcomes on CampusInsight gave me confidence that my engineering degree would be worth the investment. Now I'm thriving in my dream job!",
      name: "Aisha Patel",
      role: "Recent Graduate",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      college: "UC Berkeley",
      decision: "Chose over Stanford and UCLA",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prevIndex) =>
        (prevIndex - 1 + testimonials.length) % testimonials.length,
    );
  };

  return (
    <section id="testimonials" className="py-16 bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto">
            Hear from students who found their perfect college match using
            CampusInsight.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 md:p-12">
            <div className="absolute top-0 left-0 transform -translate-x-4 -translate-y-4">
              <Quote className="h-16 w-16 text-blue-500 opacity-50" />
            </div>

            <div className="relative z-10">
              <p className="text-xl md:text-2xl font-medium mb-8 italic">
                "{testimonials[currentIndex].quote}"
              </p>

              <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="flex items-center mb-4 md:mb-0">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].name}
                    className="w-16 h-16 rounded-full mr-4 border-2 border-blue-400"
                  />
                  <div>
                    <h4 className="text-lg font-bold">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-blue-300">
                      {testimonials[currentIndex].role} at{" "}
                      {testimonials[currentIndex].college}
                    </p>
                    <p className="text-sm text-blue-300">
                      {testimonials[currentIndex].decision}
                    </p>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={prevTestimonial}
                    className="p-2 rounded-full bg-blue-800 hover:bg-blue-700 transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-2 rounded-full bg-blue-800 hover:bg-blue-700 transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentIndex(index);
                }}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${index === currentIndex ? "bg-white w-6" : "bg-white/40"}`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
