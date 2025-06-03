import { useEffect } from 'react';
import Navbar from "./Landing/Navbar";
import Hero from './Landing/Hero';
import FeaturedReviews from './Landing/FeaturedReview';
import HowItWorks from './Landing/HowItWorks';
import TopColleges from './Landing/TopColleges';
import Testimonials from './Landing/Testimonials';
import CTASection from './Landing/CTASection';
import Footer from './Landing/Footer';
import './animations.css';

function App() {
  useEffect(() => {
    
    // Optional: Add any scroll animation or other effects
    const handleScroll = () => {
      const elements = document.querySelectorAll('.animate-on-scroll');
      elements.forEach(element => {
        const position = element.getBoundingClientRect();
        
        // If element is in viewport
        if(position.top < window.innerHeight && position.bottom >= 0) {
          element.classList.add('animate-fade-in');
        }
      });
    };
    
    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <FeaturedReviews />
      <HowItWorks />
      <TopColleges />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
}

export default App;