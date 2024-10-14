import React from "react";

const AboutSection = ({ about, setAbout }) => {
  const handleAboutChange = (e) => {
    setAbout(e.target.value);
  };

  return (
    <div className=" shadow-md rounded-lg p-6 mb-6 mt-6 font-poppins border border-gray-300">
      <h3 className="text-2xl font-semibold mb-4 text-var(--text-color)">About</h3>
      <textarea
        value={about}
        onChange={handleAboutChange}
        maxLength={500}
        className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-[var(--primary-color)] resize-none"
        placeholder="Tell us about yourself..."
        rows="4"
      />
      <p className="text-gray-500 mt-2">Maximum 500 characters.</p>
    </div>
  );
};

export default AboutSection;
