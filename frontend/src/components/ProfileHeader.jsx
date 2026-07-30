function ProfileHeader({ profile }) {
  return (
    <div className="profile-header">
      <img
        src={profile.titlePhoto}
        alt="Profile"
        className="profile-image"
      />

      <h2>
        {profile.firstName} {profile.lastName}
      </h2>

      <h3 className="profile-handle">
        @{profile.handle}
      </h3>
    </div>
  );
}

export default ProfileHeader;