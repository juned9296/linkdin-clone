const EducationSection = ({ education, setEducation }) => {
    const addEducation = () => {
      const newEducation = prompt("Enter your new education:");
      if (newEducation) {
        setEducation([...education, newEducation]);
      }
    };
  
    return (
      <div className="bg-white shadow-lg rounded-lg p-4 mb-4">
        <h3 className="text-xl font-semibold">Education</h3>
        {education.length > 0 ? (
          education.map((edu, index) => (
            <p key={index} className="text-gray-700">{edu}</p>
          ))
        ) : (
          <p className="text-gray-500">No education listed.</p>
        )}
        <button
          onClick={addEducation}
          className="bg-[var(--primary-color)] text-[var(--button-text-color)] px-4 py-2 rounded mt-2 transition-all hover:bg-[var(--hover-color)]"
        >
          Add Education
        </button>
      </div>
    );
  };
  
  export default EducationSection;
  