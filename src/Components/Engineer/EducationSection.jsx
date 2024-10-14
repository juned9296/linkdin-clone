import React from "react";
import { education } from "../../data"; 
import { GraduationCap, Book, School } from "lucide-react";

const EducationSection = () => {
  // Function to map education levels to icons
  const getIcon = (level) => {
    switch (level) {
      case "Bachelor":
        return <GraduationCap className="w-5 h-5 text-var(--primary-color)" />;
      case "Master":
        return <Book className="w-5 h-5 text-var(--primary-color)" />;
      case "High School":
        return <School className="w-5 h-5 text-var(--primary-color)" />;
      default:
        return <School className="w-5 h-5 text-var(--primary-color)" />; // Default icon
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mb-4 font-poppins border border-gray-300">
      <h3 className="text-xl font-semibold font-heading mb-4 text-var(--text-color)">Education</h3>
      {education.length > 0 ? (
        <ul className="space-y-3">
          {education.map(({ id, degree, institution, duration, description, level }) => (
            <li key={id} className="flex items-start p-4 bg-gray-100 rounded-lg transition-all duration-300 hover:shadow-md">
              <div className="flex-shrink-0 mr-3">
                {getIcon(level)} {/* Correctly display the icon */}
              </div>
              <div>
                <h4 className="font-semibold text-gray-700">{degree}</h4>
                <p className="text-gray-500">{institution}</p>
                <p className="text-gray-400">{duration}</p>
                <p className="text-gray-600">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No education listed.</p>
      )}
      <button className="mt-6 bg-var(--primary-color) text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:bg-var(--hover-color) focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-var(--hover-color)">
        Add Education
      </button>
    </div>
  );
};

export default EducationSection;
