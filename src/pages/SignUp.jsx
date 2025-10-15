// import { useNavigate } from "react-router-dom";
// import "./Auth.css";

// export default function SignUp() {
//   const navigate = useNavigate();

//   const handleSignup = (e) => {
//     e.preventDefault();
//     alert("Signup successful!");
//     navigate("/login");
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleSignup}>
//         <h2>Sign Up</h2>
//         <input type="text" placeholder="Full Name" required />
//         <input type="email" placeholder="Email" required />
//         <input type="password" placeholder="Password" required />
//         <button type="submit">Sign Up</button>
//         <p>
//           Already have an account?{" "}
//           <span onClick={() => navigate("/login")}>Login</span>
//         </p>
//       </form>
//     </div>
//   );
// }


import React from "react";
import { useNavigate } from "react-router-dom";
import "./SignUp.css";

export default function SignUp() {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    alert("Signup successful!");
    navigate("/login");
  };

  return (
    <div className="signup-page">
      <form className="signup-form" onSubmit={handleSignup}>
        <h2>Sign Up</h2>
        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Sign Up</button>
        <p>
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login</span>
        </p>
      </form>
    </div>
  );
}
