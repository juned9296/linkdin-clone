import React, { useState } from "react";

const JobRequirementsSection = ({ requirements, onApply, onUpdate }) => {
  const [currentRequirements, setCurrentRequirements] = useState(requirements);
  const [newRequirement, setNewRequirement] = useState({
    title: "",
    numberOfHires: "",
    budget: "",
    skills: "",
    location: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewRequirement((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddRequirement = () => {
    if (newRequirement.title.trim()) {
      const updatedRequirements = [...currentRequirements, newRequirement];
      setCurrentRequirements(updatedRequirements);
      onUpdate(updatedRequirements); // Call the update function
      setNewRequirement({
        title: "",
        numberOfHires: "",
        budget: "",
        skills: "",
        location: "",
      });
    }
  };

  const handleDeleteRequirement = (index) => {
    const updatedRequirements = currentRequirements.filter((_, i) => i !== index);
    setCurrentRequirements(updatedRequirements);
    onUpdate(updatedRequirements); // Call the update function
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-2xl font-semibold text-gray-800 mb-4">Job Requirements</h3>
      <ul className="space-y-4 mb-4">
        {currentRequirements.map((req, index) => (
          <li key={index} className="bg-gray-100 p-4 rounded flex justify-between items-center">
            <div>
              <strong className="text-lg">{req.title}</strong><br />
              <span className="text-gray-600">Hires: {req.numberOfHires}</span> | 
              <span className="text-gray-600"> Budget: {req.budget}</span> | 
              <span className="text-gray-600"> Skills: {req.skills}</span> | 
              <span className="text-gray-600"> Location: {req.location}</span>
            </div>
            <div>
              <button
                className="ml-2 bg-blue-600 text-white py-1 px-3 rounded hover:bg-blue-700"
                onClick={() => onApply(req)}
              >
                Apply
              </button>
              <button
                className="ml-2 text-red-600 hover:text-red-800"
                onClick={() => handleDeleteRequirement(index)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="border-t pt-4">
        <h4 className="text-xl font-semibold mb-2">Add New Requirement</h4>
        <input
          type="text"
          name="title"
          placeholder="Job Title"
          value={newRequirement.title}
          onChange={handleInputChange}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="number"
          name="numberOfHires"
          placeholder="Number of Hires"
          value={newRequirement.numberOfHires}
          onChange={handleInputChange}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="text"
          name="budget"
          placeholder="Budget"
          value={newRequirement.budget}
          onChange={handleInputChange}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="text"
          name="skills"
          placeholder="Required Skills"
          value={newRequirement.skills}
          onChange={handleInputChange}
          className="border p-2 rounded w-full mb-2"
        />
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={newRequirement.location}
          onChange={handleInputChange}
          className="border p-2 rounded w-full mb-2"
        />
        <button
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          onClick={handleAddRequirement}
        >
          Add Requirement
        </button>
      </div>
    </div>
  );
};

export default JobRequirementsSection;
