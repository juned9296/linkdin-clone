import React, { useState } from "react"; // Import useState for managing state
import { experiences as initialExperiences } from "../../data"; // Adjust path based on your project structure
import { Briefcase, Calendar, Info, Edit3, Trash, Save } from "lucide-react"; // Import relevant icons

const ExperienceSection = () => {
  const [experiences, setExperiences] = useState(initialExperiences); // State for experience entries
  const [newExperience, setNewExperience] = useState({
    position: "",
    company: "",
    duration: "",
    description: "",
  });
  const [showForm, setShowForm] = useState(false); // State to toggle form visibility
  const [editingExperience, setEditingExperience] = useState(null); // State to track which experience is being edited

  // Function to handle input changes for the new experience form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewExperience((prev) => ({ ...prev, [name]: value }));
  };

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingExperience) {
      // Update existing experience
      setExperiences((prev) =>
        prev.map((entry) =>
          entry.id === editingExperience
            ? { id: editingExperience, ...newExperience } // Update with new values
            : entry
        )
      );
      setEditingExperience(null); // Clear the editing mode
    } else {
      // Add new experience
      setExperiences((prev) => [
        ...prev,
        { id: Date.now(), ...newExperience }, // Generate a new ID
      ]);
    }
    setNewExperience({ position: "", company: "", duration: "", description: "" }); // Reset input fields
    setShowForm(false); // Hide the form after submission
  };

  // Function to handle delete action
  const handleDelete = (id) => {
    setExperiences((prev) => prev.filter((entry) => entry.id !== id));
  };

  // Function to start editing an experience
  const handleEdit = (experience) => {
    setEditingExperience(experience.id);
    setNewExperience({
      position: experience.position,
      company: experience.company,
      duration: experience.duration,
      description: experience.description,
    });
    setShowForm(true); // Show the form when editing
  };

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
              <div className="flex-grow">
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
              {/* Edit button */}
              <button
                onClick={() => handleEdit({ id, position, company, duration, description })}
                className="ml-4 bg-transparent text-var(--primary-color) p-2 hover:text-blue-600 transition-all duration-300"
              >
                <Edit3 className="w-5 h-5" /> {/* Edit icon */}
              </button>
              {/* Delete button */}
              <button
                onClick={() => handleDelete(id)}
                className="ml-2 bg-red-500 text-white px-3 py-1 rounded-lg transition-all duration-300 hover:bg-red-600 focus:outline-none"
              >
                <Trash className="w-5 h-5" /> {/* Trash icon for delete */}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No experiences listed.</p>
      )}

      {/* Button to toggle the form visibility */}
      <button
        onClick={() => {
          setShowForm(!showForm);
          setEditingExperience(null); // Clear editing mode when toggling
        }}
        className="mt-5 ms-4 
             bg-[var(--primary-color)] 
             text-[var(--button-text-color)] 
             font-semibold 
             px-4    
             py-2    
             rounded-lg 
             transition-all 
             duration-300 
             hover:bg-[var(--hover-color)] 
             focus:outline-none 
             focus:ring-2 
             focus:ring-offset-2 
             focus:ring-[var(--hover-color)] 
             text-sm"
      >
        {showForm ? "Cancel" : "Add Experience"}
      </button>

      {/* Form to add or edit experience */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mt-4">
          <input
            type="text"
            name="position"
            value={newExperience.position}
            onChange={handleChange}
            placeholder="Position"
            required
            className="block w-full mb-2 p-2 border border-gray-300 rounded-lg"
          />
          <input
            type="text"
            name="company"
            value={newExperience.company}
            onChange={handleChange}
            placeholder="Company"
            required
            className="block w-full mb-2 p-2 border border-gray-300 rounded-lg"
          />
          <input
            type="text"
            name="duration"
            value={newExperience.duration}
            onChange={handleChange}
            placeholder="Duration"
            required
            className="block w-full mb-2 p-2 border border-gray-300 rounded-lg"
          />
          <textarea
            name="description"
            value={newExperience.description}
            onChange={handleChange}
            placeholder="Description"
            required
            className="block w-full mb-2 p-2 border border-gray-300 rounded-lg"
          />
          <button
            type="submit"
            className="mt-2 bg-[var(--primary-color)] text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300 hover:bg-[var(--hover-color)]"
          >
            {editingExperience ? "Update" : "Add"} {/* Change button text based on mode */}
          </button>
        </form>
      )}
    </div>
  );
};

export default ExperienceSection;
