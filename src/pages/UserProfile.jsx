import React, { useState } from "react";
import "./UserProfile.css";

export default function UserProfile() {
  const [resume, setResume] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [userData, setUserData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    mobile: "",
    email: "",
    address: "",
  });

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleResumeUpload = (e) => {
    setResume(e.target.files[0]);
    alert("Resume uploaded successfully!");
  };

  const handleEditToggle = () => {
    setEditMode(!editMode);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setEditMode(false);
    alert("Profile updated successfully!");
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h2>User Profile</h2>
        <form className="profile-form" onSubmit={handleSave}>
          <div className="form-row">
            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={userData.firstName}
                onChange={handleChange}
                disabled={!editMode}
                required
              />
            </div>

            <div className="form-group">
              <label>Middle Name</label>
              <input
                type="text"
                name="middleName"
                value={userData.middleName}
                onChange={handleChange}
                disabled={!editMode}
              />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={userData.lastName}
                onChange={handleChange}
                disabled={!editMode}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Mobile Number</label>
              <input
                type="tel"
                name="mobile"
                value={userData.mobile}
                onChange={handleChange}
                disabled={!editMode}
                required
              />
            </div>

            <div className="form-group">
              <label>Email ID</label>
              <input
                type="email"
                name="email"
                value={userData.email}
                onChange={handleChange}
                disabled={!editMode}
                required
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label>Address</label>
            <textarea
              name="address"
              value={userData.address}
              onChange={handleChange}
              disabled={!editMode}
              rows="3"
              required
            ></textarea>
          </div>

          <div className="form-group full-width">
            <label>Upload Resume</label>
            {resume ? (
              <div className="resume-section">
                <p>📄 {resume.name}</p>
                <button
                  type="button"
                  className="edit-resume-btn"
                  onClick={() => document.getElementById("resumeUpload").click()}
                >
                  Edit Resume
                </button>
              </div>
            ) : (
              <input
                id="resumeUpload"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeUpload}
              />
            )}
          </div>

          <div className="button-group">
            {editMode ? (
              <button type="submit" className="save-btn">
                Save Changes
              </button>
            ) : (
              <button
                type="button"
                className="edit-btn"
                onClick={handleEditToggle}
              >
                Edit Profile
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
