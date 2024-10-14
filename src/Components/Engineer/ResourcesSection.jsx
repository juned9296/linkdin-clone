import React from "react";
import { resources } from "../../data"; // Adjust the path based on your project structure
import { BookOpen, Code, Laptop, Video, Link as ExternalLink } from "lucide-react"; // Import the necessary icons

const ResourcesSection = () => {
  // Function to map resource names to corresponding icons
  const getIcon = (iconName) => {
    switch (iconName) {
      case "react":
        return <ExternalLink className="w-5 h-5 text-var(--primary-color)" />; // Use ExternalLink for external resources
      case "tailwind":
        return <div className="w-5 h-5 bg-blue-400 rounded-full" />; // Placeholder for Tailwind icon
      case "book":
        return <BookOpen className="w-5 h-5 text-var(--primary-color)" />;
      case "code":
        return <Code className="w-5 h-5 text-var(--primary-color)" />;
      case "laptop":
        return <Laptop className="w-5 h-5 text-var(--primary-color)" />;
      case "video":
        return <Video className="w-5 h-5 text-var(--primary-color)" />;
      default:
        return null;
    }
  };

  return (
    <div className=" shadow-md rounded-lg p-6 mb-4 mt-6  font-poppins border border-gray-300">
      <h3 className="text-xl font-semibold font-heading mb-4 text-var(--text-color)">Resources</h3>
      {resources.length > 0 ? (
        <ul className="space-y-3">
          {resources.map(({ id, name, icon, link }) => (
            <li key={id} className="flex items-center p-4 bg-gray-100 rounded-lg transition-all duration-300 hover:shadow-md">
              {getIcon(icon)}
              <a href={link} target="_blank" rel="noopener noreferrer" className="ml-2 text-gray-700 hover:text-var(--primary-color)">{name}</a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No resources saved.</p>
      )}
      <button className="mt-6 bg-var(--primary-color) text-black font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:bg-var(--hover-color) focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-var(--hover-color)">
        Show all resources
      </button>
    </div>
  );
};

export default ResourcesSection;
