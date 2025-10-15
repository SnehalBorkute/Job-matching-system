// // import React from "react";
// // import { useNavigate } from "react-router-dom";
// // import "./UserDashboard.css";

// // export default function UserDashboard() {
// //   const navigate = useNavigate();

// //   const handleLogout = () => {
// //     alert("Logged out successfully!");
// //     navigate("/login");
// //   };

// //   return (
// //     <div className="dashboard-container">
// //       {/* Navbar */}
// //       <nav className="navbar">
// //         <div className="logo">ATS Dashboard</div>
// //         <div className="nav-links">
// //           <button onClick={() => navigate("/profile")}>Profile</button>
// //           <button onClick={() => navigate("/jobs")}>Job Opportunities</button>
// //           <button onClick={handleLogout} className="logout-btn">Logout</button>
// //         </div>
// //       </nav>

// //       {/* Dashboard content */}
// //       <div className="dashboard-content">
// //         <h1>Welcome, User 👋</h1>
// //         <p>
// //           This is your personal dashboard. Explore job opportunities, manage your
// //           profile, and stay updated!
// //         </p>

// //         <div className="cards">
// //           <div className="card">
// //             <h3>Profile Overview</h3>
// //             <p>View and edit your details here.</p>
// //             <button onClick={() => navigate("/profile")}>Go to Profile</button>
// //           </div>

// //           <div className="card">
// //             <h3>Job Opportunities</h3>
// //             <p>Find AI-matched job roles just for you.</p>
// //             <button onClick={() => navigate("/jobs")}>View Jobs</button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// import { useNavigate } from "react-router-dom";
// import "./UserDashboard.css";

// export default function UserDashboard() {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     alert("You have been logged out!");
//     navigate("/login");
//   };

//   return (
//     <div className="dashboard-container">
//       <nav className="navbar">
//         <div className="logo">ATS Dashboard</div>
//         <ul className="nav-links">
//           <li onClick={() => navigate("/profile")}>User Profile</li>
//           <li onClick={() => navigate("/jobs")}>Job Opportunities</li>
//           <li onClick={handleLogout}>Logout</li>
//         </ul>
//       </nav>

//       <div className="dashboard-content">
//         <h1>Welcome to your Dashboard!</h1>
//         <p>
//           Explore the latest job opportunities, manage your profile, and track your applications — all in one place.
//         </p>
//         <button className="explore-btn" onClick={() => navigate("/jobs")}>
//           Explore Jobs
//         </button>
//       </div>
//     </div>
//   );
// }


import { useNavigate } from "react-router-dom";
import "./UserDashboard.css";

export default function UserDashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    alert("You have been logged out!");
    navigate("/");
  };

  return (
    <div className="dashboard-page">
      <nav className="navbar">
        <div className="logo">ATS Dashboard</div>
        <ul className="nav-links">
          <li onClick={() => navigate("/profile")}>User Profile</li>
          <li onClick={() => navigate("/jobs")}>Job Opportunities</li>
          <li onClick={handleLogout}>Logout</li>
        </ul>
      </nav>

      <main className="dashboard-main">
        <div className="content">
          <h1>Welcome to Your Dashboard</h1>
          <p>
            Explore top job opportunities that match your skills and manage your
            professional profile — all in one place.
          </p>
          <button className="explore-btn" onClick={() => navigate("/jobs")}>
            Explore Jobs
          </button>
        </div>
      </main>
    </div>
  );
}

