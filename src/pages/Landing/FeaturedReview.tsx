import React from "react";
import { Star, ThumbsUp, MessageSquare } from "lucide-react";

interface ReviewCardProps {
  collegeName: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  review: string;
  studentName: string;
  studentYear: string;
  studentImage: string;
  program: string;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  collegeName,
  rating,
  reviewCount,
  imageUrl,
  review,
  studentName,
  studentYear,
  studentImage,
  program,
}) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48">
        <img
          src={imageUrl}
          alt={collegeName}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4 text-white">
          <h3 className="text-xl font-bold">{collegeName}</h3>
          <div className="flex items-center mt-1">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                />
              ))}
            </div>
            <span className="ml-2 text-sm">({reviewCount} reviews)</span>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start mb-4">
          <img
            src={studentImage}
            alt={studentName}
            className="w-10 h-10 rounded-full mr-3"
          />
          <div>
            <div className="font-medium">{studentName}</div>
            <div className="text-sm text-gray-500">
              {program} • {studentYear}
            </div>
          </div>
        </div>
        <p className="text-gray-700 mb-4">"{review}"</p>
        <div className="flex justify-between text-sm text-gray-500">
          <button className="flex items-center hover:text-blue-600 transition-colors">
            <ThumbsUp className="h-4 w-4 mr-1" /> Helpful (24)
          </button>
          <button className="flex items-center hover:text-blue-600 transition-colors">
            <MessageSquare className="h-4 w-4 mr-1" /> Comment (5)
          </button>
        </div>
      </div>
    </div>
  );
};

const FeaturedReviews: React.FC = () => {
  const reviews = [
    {
      collegeName: "Massachusetts Institute of Technology",
      rating: 4.8,
      reviewCount: 532,
      imageUrl:
        "https://images.pexels.com/photos/356086/pexels-photo-356086.jpeg?auto=compress&cs=tinysrgb&w=1600",
      review:
        "The engineering program at MIT is extremely challenging but equally rewarding. The professors are world-class and the research opportunities are unmatched anywhere else.",
      studentName: "Alex Johnson",
      studentYear: "Class of 2022",
      studentImage: "https://randomuser.me/api/portraits/men/32.jpg",
      program: "Electrical Engineering",
    },
    {
      collegeName: "Stanford University",
      rating: 4.7,
      reviewCount: 489,
      imageUrl:
        "https://images.pexels.com/photos/207684/pexels-photo-207684.jpeg?auto=compress&cs=tinysrgb&w=1600",
      review:
        "Stanford's engineering program combines theory with practical application beautifully. The Silicon Valley location gives incredible access to industry connections and internships.",
      studentName: "Sophia Chen",
      studentYear: "Class of 2023",
      studentImage: "https://randomuser.me/api/portraits/women/44.jpg",
      program: "Computer Science",
    },
    {
      collegeName: "Georgia Institute of Technology",
      rating: 4.5,
      reviewCount: 412,
      imageUrl:
        "https://images.pexels.com/photos/159490/yale-university-landscape-universities-schools-159490.jpeg?auto=compress&cs=tinysrgb&w=1600",
      review:
        "Georgia Tech offers an incredible balance of academic rigor and practical skills. The co-op program is excellent for getting real-world experience while studying.",
      studentName: "Marcus Williams",
      studentYear: "Class of 2021",
      studentImage: "https://randomuser.me/api/portraits/men/75.jpg",
      program: "Mechanical Engineering",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured College Reviews
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear directly from students who've been there. Authentic reviews to
            help you make the right choice.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <ReviewCard key={index} {...review} />
          ))}
        </div>
        <div className="text-center mt-12">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-md transition-colors">
            Browse All College Reviews
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedReviews;
