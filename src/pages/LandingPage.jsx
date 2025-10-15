// import React from "react";
// import { Link } from "react-router-dom";
// import "./LandingPage.css";

// export default function LandingPage() {
//   return (
//     <div className="landing-page">
//       {/* Navbar */}
//       <nav className="navbar">
//         <div className="logo">ATS</div>
//         <div className="nav-links">
//           <Link to="/signup" className="nav-btn">Sign Up</Link>
//           <Link to="/login" className="nav-btn">Login</Link>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="content">
//         <h1>Welcome to ATS</h1>
//         <p>
//           AI-powered Applicant Tracking System that automatically scans, matches, 
//           and suggests the best jobs for you. Upload your resume and let our AI do the rest!
//         </p>
//         <div className="action-btns">
//           <Link to="/signup" className="primary-btn">Get Started</Link>
//         </div>
//       </div>
//     </div>
//   );
// }
import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

export default function LandingPage() {
  return (
    <div className="landing-page">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">ATS</div>
        <div className="nav-links">
          <Link to="/signup" className="nav-btn">Sign Up</Link>
          <Link to="/login" className="nav-btn">Login</Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="content">
        <h1>Welcome to ATS</h1>
        <p>
          Your AI-powered Applicant Tracking System that simplifies recruitment.
          Upload your resume, get real-time job matches, and manage everything in one place.
        </p>
        <Link to="/signup" className="primary-btn">Get Started</Link>
      </div>
    </div>
  );
}
