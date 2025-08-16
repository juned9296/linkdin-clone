import React, { useState } from "react"; 
import { GraduationCap, Book, School, Edit3, Trash, Save, PlusCircle } from "lucide-react"; 

const EducationSection = () => {
  const [education, setEducation] = useState([
    { id: 1, degree: "Bachelor of Science in Computer Science", institution: "University A", duration: "2018 - 2022", description: "Focused on software development.", level: "Bachelor" },
    { id: 2, degree: "Master of Science in Software Engineering", institution: "University B", duration: "2022 - 2024", description: "Specialized in AI and Machine Learning.", level: "Master" },
  ]);
  
  const [editingEducation, setEditingEducation] = useState(null);
  const [newEducation, setNewEducation] = useState({
    degree: "",
    institution: "",
    duration: "",
    description: "",
    level: "Bachelor", // Default level
  });
  const [showForm, setShowForm] = useState(false);

  const getIcon = (level) => {
    switch (level) {
      case "Bachelor":
        return <GraduationCap className="w-5 h-5 text-var(--primary-color)" />;
      case "Master":
        return <Book className="w-5 h-5 text-var(--primary-color)" />;
      case "High School":
        return <School className="w-5 h-5 text-var(--primary-color)" />;
      default:
        return <School className="w-5 h-5 text-var(--primary-color)" />;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewEducation((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingEducation) {
      setEducation((prev) =>
        prev.map((entry) =>
          entry.id === editingEducation ? { ...entry, ...newEducation } : entry
        )
      );
      setEditingEducation(null);
    } else {
      setEducation((prev) => [
        ...prev,
        { id: Date.now(), ...newEducation },
      ]);
    }
    
    setNewEducation({
      degree: "",
      institution: "",
      duration: "",
      description: "",
      level: "Bachelor", // Reset to default level
    });
    setShowForm(false);
  };

  const handleEdit = (id) => {
    const entryToEdit = education.find((entry) => entry.id === id);
    setEditingEducation(id);
    setNewEducation(entryToEdit); // Populate the form with the current education details
    setShowForm(true); // Show the form for editing
  };

  const handleDelete = (id) => {
    setEducation((prev) => prev.filter((entry) => entry.id !== id));
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 mb-4 font-poppins border border-gray-300">
      <h3 className="text-xl font-semibold font-heading mb-4 text-var(--text-color)">
        Education
      </h3>
      {education.length > 0 ? (
        <ul className="space-y-3">
          {education.map(
            ({ id, degree, institution, duration, description, level }) => (
              <li
                key={id}
                className="flex items-start p-4 bg-gray-100 rounded-lg transition-all duration-300 hover:shadow-md"
              >
                <div className="flex-shrink-0 mr-3">
                  {getIcon(level)} 
                </div>
                <div className="flex-grow">
                  <h4 className="font-semibold text-gray-700">{degree}</h4>
                  <p className="text-gray-500">{institution}</p>
                  <p className="text-gray-400">{duration}</p>
                  <p className="text-gray-600">{description}</p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(id)}
                    className="bg-transparent p-2 hover:text-var(--primary-color) transition-all duration-300"
                  >
                    <Edit3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(id)}
                    className="bg-transparent p-2 hover:text-red-500 transition-all duration-300"
                  >
                    <Trash className="w-5 h-5" />
                  </button>
                </div>
              </li>
            )
          )}
        </ul>
      ) : (
        <p className="text-gray-500">No education listed.</p>
      )}
      
      <button
        onClick={() => {
          setShowForm(!showForm);
          setEditingEducation(null); // Reset editing state when toggling form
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
        {showForm ? "Cancel" : "Add Education"}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="mt-4">
          <input
            type="text"
            name="degree"
            value={newEducation.degree}
            onChange={handleChange}
            placeholder="Degree"
            required
            className="block w-full mb-2 p-2 border border-gray-300 rounded-lg"
          />
          <input
            type="text"
            name="institution"
            value={newEducation.institution}
            onChange={handleChange}
            placeholder="Institution"
            required
            className="block w-full mb-2 p-2 border border-gray-300 rounded-lg"
          />
          <input
            type="text"
            name="duration"
            value={newEducation.duration}
            onChange={handleChange}
            placeholder="Duration"
            required
            className="block w-full mb-2 p-2 border border-gray-300 rounded-lg"
          />
          <textarea
            name="description"
            value={newEducation.description}
            onChange={handleChange}
            placeholder="Description"
            required
            className="block w-full mb-2 p-2 border border-gray-300 rounded-lg"
          />
          <select
            name="level"
            value={newEducation.level}
            onChange={handleChange}
            className="block w-full mb-2 p-2 border border-gray-300 rounded-lg"
          >
            <option value="Bachelor">Bachelor</option>
            <option value="Master">Master</option>
            <option value="High School">High School</option>
          </select>
          <button
            type="submit"
            className="mt-2 bg-[var(--primary-color)] text-white font-semibold px-4 py-2 rounded-lg transition-all duration-300 hover:bg-[var(--hover-color)]"
          >
            {editingEducation ? "Update" : "Add"} {/* Button text changes based on editing state */}
          </button>
        </form>
      )}
    </div>
  );
};

export default EducationSection;
