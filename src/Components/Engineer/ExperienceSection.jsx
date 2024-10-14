const ExperienceSection = ({ experiences, setExperiences }) => {
    const addExperience = () => {
      const newExperience = prompt("Enter your new experience:");
      if (newExperience) {
        setExperiences([...experiences, newExperience]);
      }
    };
  
    return (
      <div className="bg-white shadow-lg rounded-lg p-4 mb-4">
        <h3 className="text-xl font-semibold">Experience</h3>
        {experiences.length > 0 ? (
          experiences.map((exp, index) => (
            <p key={index} className="text-gray-700">{exp}</p>
          ))
        ) : (
          <p className="text-gray-500">No experiences listed.</p>
        )}
        <button
          onClick={addExperience}
          className="bg-[var(--primary-color)] text-[var(--button-text-color)] px-4 py-2 rounded mt-2 transition-all hover:bg-[var(--hover-color)]"
        >
          Add Experience
        </button>
      </div>
    );
  };
  
  export default ExperienceSection;
  