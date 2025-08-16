const ProfileHeader = ({ profileData }) => {
    return (
      <div className="bg-white shadow-lg rounded-lg p-4 mb-4">
        <h2 className="text-2xl font-semibold text-[var(--text-color)]">{profileData.name}</h2>
        <p>{profileData.followers} Followers</p>
        <p className="text-gray-600">Contact: {profileData.contactInfo}</p>
      </div>
    );
  };
  
  export default ProfileHeader;
  