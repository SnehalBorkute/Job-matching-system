// import { useNavigate } from "react-router-dom";
// import "./Auth.css";

// export default function Login() {
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     alert("Login successful!");
//     navigate("/");
//   };

//   return (
//     <div className="auth-container">
//       <form className="auth-form" onSubmit={handleLogin}>
//         <h2>Login</h2>
//         <input type="email" placeholder="Email" required />
//         <input type="password" placeholder="Password" required />
//         <button type="submit">Login</button>
//         <p>
//           Don’t have an account?{" "}
//           <span onClick={() => navigate("/signup")}>Sign Up</span>
//         </p>
//       </form>
//     </div>
//   );
// }
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login successful!");
    navigate("/dashboard"); // Change to your dashboard route
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Login</h2>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Login</button>
        <p>
          Don't have an account?{" "}
          <span onClick={() => navigate("/signup")}>Sign Up</span>
          
        </p>
      </form>
    </div>
  );
}
