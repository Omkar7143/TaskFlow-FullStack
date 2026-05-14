import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useState } from "react";

export default function Header() {

  const navigate = useNavigate();

  const [openProfile, setOpenProfile] =
    useState(false);

  const user = {
    name: "Omkar Jadhav",
    uid: "EMP1024",
    role: "ADMIN",
  };

  // LOGOUT

  const logout = () => {

    localStorage.clear();

    navigate("/");

  };

  return (

    <header className="header">

      {/* LOGO */}

      <div className="logo">

        TaskFlow

      </div>

      {/* SEARCH */}

      <input
        className="header-search"
        placeholder="Search in Action..."
      />

      {/* LINKS */}

      <div className="header-links">

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/create-project">
          Projects
        </Link>

        <Link to="/create-task">
          Tasks
        </Link>

        {/* PROFILE */}

        <div className="profile-wrapper">

          <div
            className="profile-circle"
            onClick={() =>
              setOpenProfile(!openProfile)
            }
          >
            OM
          </div>

          {/* DROPDOWN */}

          {openProfile && (

            <div className="profile-dropdown">

              {/* USER INFO */}

              <div className="profile-info">

                <h4>{user.name}</h4>

                <p>{user.uid}</p>

                <span>{user.role}</span>

              </div>

              {/* PROFILE */}

              <button
                onClick={() => {

                  navigate("/profile");

                  setOpenProfile(false);

                }}
              >
                Profile
              </button>

              {/* SETTINGS */}

              <button
                onClick={() => {

                  navigate("/settings");

                  setOpenProfile(false);

                }}
              >
                Settings
              </button>

              {/* LOGOUT */}

              <button
                className="logout-btn"
                onClick={logout}
              >
                Logout
              </button>

            </div>

          )}

        </div>

      </div>

    </header>
  );
}