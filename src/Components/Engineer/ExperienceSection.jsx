import React from "react";
import { experiences } from "../../data"; // Adjust path based on your project structure
import { Briefcase, Calendar, Info } from "lucide-react"; // Import relevant icons

const ExperienceSection = () => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6 mt-6 font-poppins border border-gray-300">
      <h3 className="text-xl font-semibold font-heading mb-4 text-var(--text-color)">Experience</h3>
      {experiences.length > 0 ? (
        <ul className="space-y-4">
          {experiences.map(({ id, position, company, duration, description }) => (
            <li key={id} className="p-4 bg-gray-100 rounded-lg transition-all duration-300 hover:shadow-md flex items-start">
              <div className="flex-shrink-0 mr-3">
                <Briefcase className="w-6 h-6 text-var(--primary-color)" /> {/* Briefcase icon for job title */}
              </div>
              <div>
                <h4 className="text-lg font-semibold text-var(--primary-color)">{position}</h4>
                <p className="text-gray-700">{company}</p>
                <p className="text-gray-500 flex items-center">
                  <Calendar className="w-4 h-4 mr-1" /> {/* Calendar icon for duration */}
                  {duration}
                </p>
                <p className="mt-2 text-gray-600 flex items-center">
                  <Info className="w-4 h-4 mr-1" /> {/* Info icon for description */}
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No experiences listed.</p>
      )}
      <button className="mt-6 bg-var(--primary-color) text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:bg-var(--hover-color) focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-var(--hover-color)">
        Show all experiences
      </button>
    </div>
  );
};

export default ExperienceSection;
