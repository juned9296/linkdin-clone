const AnalyticsSection = ({ profileData }) => {
    return (
      <div className="bg-white shadow-lg rounded-lg p-4 mb-4">
        <h3 className="text-xl font-semibold">Analytics</h3>
        <p>Profile Impressions: <span className="font-bold">{profileData.impressions}</span></p>
        <p>Search Appearances: <span className="font-bold">{profileData.searchAppearances}</span></p>
        <button className="bg-[var(--primary-color)] text-[var(--button-text-color)] px-4 py-2 rounded mt-2 transition-all hover:bg-[var(--hover-color)]">
          Show all analytics
        </button>
      </div>
    );
  };
  
  export default AnalyticsSection;
  