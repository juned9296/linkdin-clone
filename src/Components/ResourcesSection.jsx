const ResourcesSection = ({ resources }) => {
    return (
      <div className="bg-white shadow-lg rounded-lg p-4 mb-4">
        <h3 className="text-xl font-semibold">Resources</h3>
        {resources.length > 0 ? (
          resources.map((resource, index) => (
            <p key={index} className="text-gray-700">{resource}</p>
          ))
        ) : (
          <p className="text-gray-500">No resources saved.</p>
        )}
        <button className="bg-[var(--primary-color)] text-[var(--button-text-color)] px-4 py-2 rounded mt-2 transition-all hover:bg-[var(--hover-color)]">
          Show all resources
        </button>
      </div>
    );
  };
  
  export default ResourcesSection;
  