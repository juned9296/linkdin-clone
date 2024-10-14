const AboutSection = ({ about, setAbout }) => {
    const handleAboutChange = (e) => {
      setAbout(e.target.value);
    };
  
    return (
      <div className="bg-white shadow-lg rounded-lg p-4 mb-4">
        <h3 className="text-xl font-semibold">About</h3>
        <textarea
          value={about}
          onChange={handleAboutChange}
          maxLength={500}
          className="w-full p-2 border rounded focus:outline-none focus:ring focus:ring-[var(--primary-color)]"
          placeholder="Tell us about yourself..."
        />
        <p className="text-gray-500">Maximum 500 words.</p>
      </div>
    );
  };
  
  export default AboutSection;
  