import profile from "./vimage.png";

function UserProfile() {
  return (
    <div className="card">
      <img
        src={profile}
        alt="User"
        className="profile-img"
      />

      <h2>Aqeel Ahmad</h2>

      <p>Frontend Developer</p>

      <p>Email: aqeel557777@gmail.com</p>

    </div>
  );
}

export default UserProfile;