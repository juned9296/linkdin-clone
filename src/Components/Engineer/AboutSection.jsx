import React, { useState } from "react";

const AboutSection = ({ about, setAbout }) => {
  const [isEditing, setIsEditing] = useState(false); // State to manage editing mode

  const handleAboutChange = (e) => {
    setAbout(e.target.value);
  };

  // Function to handle saving the about text
  const handleSave = () => {
    console.log("About saved:", about); // Replace with your save logic
    setIsEditing(false); // Exit editing mode after saving
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6 mt-6 font-poppins border border-gray-300">
      <h3 className="text-2xl font-semibold mb-4 text-var(--text-color)">About</h3>
      <textarea
        value={about}
        onChange={handleAboutChange}
        maxLength={500}
        className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-[var(--primary-color)] resize-none"
        placeholder="Tell us about yourself..."
        rows="4"
        disabled={!isEditing} // Disable textarea when not editing
      />
      <p className="text-gray-500 mt-2">Maximum 500 characters.</p>
      
      {/* Button to toggle editing mode */}
      {isEditing ? (
        <div className="mt-4">
          <button
            onClick={handleSave}
            className="bg-[var(--primary-color)] text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300 hover:bg-[var(--hover-color)]"
          >
            Save
          </button>
          <button
            onClick={() => setIsEditing(false)}
            className="ml-2 bg-gray-400 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300 hover:bg-gray-500"
          >
            Cancel
          </button>
        </div>
      ) : (
        <button
          onClick={() => setIsEditing(true)}
          className="mt-4 bg-[var(--primary-color)] text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300 hover:bg-[var(--hover-color)]"
        >
          Edit About
        </button>
      )}
    </div>
  );
};

export default AboutSection;
