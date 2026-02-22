import { useState } from "react";
import registerImg from "../images/register.jpg.jpg";
function Register() {

  const [formData, setFormData] = useState({
    teamName: "",
    leaderName: "",
    collegeName: "",
    email: "",
    totalMembers: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  // 1️⃣ Get old registrations from localStorage
  const existingTeams = JSON.parse(localStorage.getItem("teams")) || [];

  // 2️⃣ Add new team
  existingTeams.push(formData);

  // 3️⃣ Save back to localStorage
  localStorage.setItem("teams", JSON.stringify(existingTeams));

  alert("Team Registered Successfully!");

  // Optional: Clear the form after submit
  setFormData({
    teamName: "",
    leaderName: "",
    collegeName: "",
    email: "",
    totalMembers: ""
  });
};

  return (
    <div className="container">
      <h2>Team Registration</h2>
      <img 
  src={registerImg} 
  alt="Team Registration"
  className="page-image"
/>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="teamName"
          placeholder="Team Name"
          value={formData.teamName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="leaderName"
          placeholder="Leader Name"
          value={formData.leaderName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="collegeName"
          placeholder="College Name"
          value={formData.collegeName}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Leader Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="totalMembers"
          placeholder="Total Members (2-4)"
          min="2"
          max="4"
          value={formData.totalMembers}
          onChange={handleChange}
          required
        />

        <button type="submit">Register Team</button>

      </form>
    </div>
  );
}

export default Register;