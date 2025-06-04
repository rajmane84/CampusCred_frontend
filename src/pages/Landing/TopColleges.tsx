import React from "react";
import { ExternalLink, MapPin } from "lucide-react";

interface CollegeCardProps {
  name: string;
  location: string;
  rating: number;
  reviewCount: number;
  acceptanceRate: string;
  topPrograms: string[];
  imageUrl: string;
}

const CollegeCard: React.FC<CollegeCardProps> = ({
  name,
  location,
  rating,
  reviewCount,
  acceptanceRate,
  topPrograms,
  imageUrl,
}) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative h-48">
        <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-gray-900 mb-1">{name}</h3>
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full font-medium">
            {acceptanceRate} acceptance
          </span>
        </div>
        <div className="flex items-center text-gray-500 mb-3">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{location}</span>
        </div>
        <div className="flex items-center mb-4">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`h-4 w-4 ${i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="ml-1 text-sm text-gray-600">
              {rating} ({reviewCount} reviews)
            </span>
          </div>
        </div>
        <div className="mb-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Top Programs:
          </h4>
          <div className="flex flex-wrap gap-2">
            {topPrograms.map((program, index) => (
              <span
                key={index}
                className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full"
              >
                {program}
              </span>
            ))}
          </div>
        </div>
        <a
          href="#"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
        >
          View College Profile
          <ExternalLink className="h-4 w-4 ml-1" />
        </a>
      </div>
    </div>
  );
};

const TopColleges: React.FC = () => {
  const colleges = [
    {
      name: "Massachusetts Institute of Technology",
      location: "Cambridge, MA",
      rating: 4.8,
      reviewCount: 532,
      acceptanceRate: "7%",
      topPrograms: ["Computer Science", "Electrical Engineering", "Aerospace"],
      imageUrl:
        "https://images.pexels.com/photos/356086/pexels-photo-356086.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
    {
      name: "Stanford University",
      location: "Stanford, CA",
      rating: 4.7,
      reviewCount: 489,
      acceptanceRate: "5%",
      topPrograms: [
        "Computer Science",
        "Mechanical Engineering",
        "Chemical Engineering",
      ],
      imageUrl:
        "https://images.pexels.com/photos/207684/pexels-photo-207684.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
    {
      name: "California Institute of Technology",
      location: "Pasadena, CA",
      rating: 4.9,
      reviewCount: 302,
      acceptanceRate: "6.4%",
      topPrograms: ["Physics", "Computer Science", "Electrical Engineering"],
      imageUrl:
        "https://images.pexels.com/photos/159490/yale-university-landscape-universities-schools-159490.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
    {
      name: "Carnegie Mellon University",
      location: "Pittsburgh, PA",
      rating: 4.6,
      reviewCount: 425,
      acceptanceRate: "15%",
      topPrograms: ["Computer Science", "Robotics", "Information Systems"],
      imageUrl:
        "https://images.pexels.com/photos/159490/yale-university-landscape-universities-schools-159490.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
  ];

  return (
    <section id="colleges" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Top Engineering Colleges
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the highest-rated engineering colleges based on student
            reviews and outcomes.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {colleges.map((college, index) => (
            <CollegeCard key={index} {...college} />
          ))}
        </div>
        <div className="text-center mt-12">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition-colors">
            Explore All Engineering Colleges
          </button>
        </div>
      </div>
    </section>
  );
};

export default TopColleges;
