export default function Profile() {

  const user = {
    name: "Omkar Jadhav",
    email: "omkar@test.com",
    uid: "EMP1024",
    role: "ADMIN",
  };

  return (

    <div className="profile-page">

      <div className="profile-card">

        <div className="profile-avatar">

          OM

        </div>

        <h1>{user.name}</h1>

        <p>{user.email}</p>

        <div className="profile-info-grid">

          <div className="profile-info-box">

            <h4>Employee ID</h4>

            <span>{user.uid}</span>

          </div>

          <div className="profile-info-box">

            <h4>Role</h4>

            <span>{user.role}</span>

          </div>

        </div>

      </div>

    </div>
  );
}