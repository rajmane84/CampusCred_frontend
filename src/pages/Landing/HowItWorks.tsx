import React from "react";
import { Search, PenSquare, Users, GraduationCap } from "lucide-react";

interface StepCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  number: number;
}

const StepCard: React.FC<StepCardProps> = ({
  icon,
  title,
  description,
  number,
}) => {
  return (
    <div className="relative bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="hidden xl:flex absolute -top-4 -left-4 w-10 h-10 rounded-full bg-blue-600 text-white items-center justify-center font-bold">
        {number}
      </div>
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 p-3 bg-blue-100 text-blue-600 rounded-full">
          {icon}
        </div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
};

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <Search className="h-6 w-6" />,
      title: "Search Colleges",
      description:
        "Browse through our comprehensive database of engineering colleges filtered by location, specialization, and rankings.",
      number: 1,
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Read Reviews",
      description:
        "Access authentic reviews and ratings from current students and alumni about academics, campus life, and career opportunities.",
      number: 2,
    },
    {
      icon: <GraduationCap className="h-6 w-6" />,
      title: "Make Informed Decisions",
      description:
        "Compare colleges based on real student experiences and find the perfect match for your educational goals.",
      number: 3,
    },
    {
      icon: <PenSquare className="h-6 w-6" />,
      title: "Share Your Experience",
      description:
        "Once you're in college, come back to share your own experiences and help future engineering aspirants.",
      number: 4,
    },
  ];

  return (
    <section id="how-it-works" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How CampusInsight Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A simple process to help you find your ideal engineering college
            through authentic student reviews.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <StepCard key={index} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
