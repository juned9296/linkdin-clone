import React, { useState } from "react";
import { BookOpen, Code, Laptop, Video, Edit3, Trash, PlusCircle, Save } from "lucide-react"; // Import necessary icons

const SkillsSection = () => {
  const [skills, setSkills] = useState([
    { id: 1, name: "React", icon: "code" },
    { id: 2, name: "Tailwind CSS", icon: "laptop" },
  ]); // Example initial state
  const [editingSkill, setEditingSkill] = useState(null); // To store the skill being edited
  const [newSkillName, setNewSkillName] = useState(""); // For adding or updating skill name

  // Function to map skill names to corresponding icons
  const getSkillIcon = (skillName) => {
    switch (skillName) {
      case "react":
        return <Code className="w-5 h-5 text-var(--primary-color)" />; // Example for React
      case "design":
        return <Laptop className="w-5 h-5 text-var(--primary-color)" />; // Example for Design
      case "book":
        return <BookOpen className="w-5 h-5 text-var(--primary-color)" />; // Example for learning skills
      case "video":
        return <Video className="w-5 h-5 text-var(--primary-color)" />; // Example for video skills
      default:
        return null;
    }
  };

  // Handler for adding a new skill
  const handleAddSkill = () => {
    if (newSkillName.trim()) {
      setSkills([...skills, { id: Date.now(), name: newSkillName, icon: "code" }]);
      setNewSkillName(""); // Reset input field
    }
  };

  // Handler for editing a skill
  const handleEditSkill = (id, name) => {
    setEditingSkill(id); // Set the skill ID that is being edited
    setNewSkillName(name); // Set the input field with the current skill name
  };

  // Handler for updating a skill
  const handleUpdateSkill = () => {
    if (newSkillName.trim()) {
      setSkills(
        skills.map((skill) =>
          skill.id === editingSkill ? { ...skill, name: newSkillName } : skill
        )
      );
      setEditingSkill(null); // Clear the editing mode
      setNewSkillName(""); // Reset the input field
    }
  };

  // Handler for deleting a skill
  const handleDeleteSkill = (id) => {
    setSkills(skills.filter((skill) => skill.id !== id));
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-6 mt-6 font-poppins border border-gray-300">
      <h3 className="text-xl font-semibold font-heading mb-4 text-var(--text-color)">Skills</h3>
      {skills.length > 0 ? (
        <ul className="space-y-3">
          {skills.map(({ id, name, icon }) => (
            <li
              key={id}
              className="flex items-center justify-between p-4 bg-gray-100 rounded-lg transition-all duration-300 hover:shadow-md"
            >
              <div className="flex items-center">
                {getSkillIcon(icon)}
                <span className="ml-2 text-gray-700">{name}</span>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEditSkill(id, name)}
                  className="bg-transparent p-2 hover:text-var(--primary-color) transition-all duration-300"
                >
                  <Edit3 className="w-5 h-5" /> {/* Pen icon for edit */}
                </button>
                <button
                  onClick={() => handleUpdateSkill(id)}
                  className={`bg-transparent p-2 hover:text-var(--primary-color) transition-all duration-300 ${
                    editingSkill !== id ? "hidden" : "" // Only show the save button when editing
                  }`}
                >
                  <Save className="w-5 h-5" /> {/* Save icon for update */}
                </button>
                <button
                  onClick={() => handleDeleteSkill(id)}
                  className="bg-transparent p-2 hover:text-red-500 transition-all duration-300"
                >
                  <Trash className="w-5 h-5" /> {/* Trash icon for delete */}
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No skills added.</p>
      )}

      {/* Input field to add or update skill */}
      <div className="mt-5 flex items-center space-x-3">
        <input
          type="text"
          value={newSkillName}
          onChange={(e) => setNewSkillName(e.target.value)}
          className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-[var(--primary-color)]"
          placeholder="Enter skill name..."
        />
        {!editingSkill ? (
          <button
            onClick={handleAddSkill}
            className="bg-[var(--primary-color)] 
                      text-[var(--button-text-color)] 
                      font-semibold px-4 py-2 
                      rounded-lg transition-all duration-300 
                      hover:bg-[var(--hover-color)] 
                      focus:outline-none focus:ring-2 
                      focus:ring-offset-2 focus:ring-[var(--hover-color)] text-sm"
          >
            <PlusCircle className="inline w-5 h-5 mr-2" /> {/* Plus icon for add */}
            Add Skill
          </button>
        ) : (
          <button
            onClick={handleUpdateSkill}
            className="bg-[var(--primary-color)] 
                      text-[var(--button-text-color)] 
                      font-semibold px-4 py-2 
                      rounded-lg transition-all duration-300 
                      hover:bg-[var(--hover-color)] 
                      focus:outline-none focus:ring-2 
                      focus:ring-offset-2 focus:ring-[var(--hover-color)] text-sm"
          >
            <Save className="inline w-5 h-5 mr-2" /> {/* Save icon for update */}
            Update Skill
          </button>
        )}
      </div>
    </div>
  );
};

export default SkillsSection;
