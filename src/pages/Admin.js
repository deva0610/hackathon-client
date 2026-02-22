import { useEffect, useState } from "react";

function Admin() {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    const savedTeams = JSON.parse(localStorage.getItem("teams")) || [];
    setTeams(savedTeams);
  }, []);

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>

      {teams.length === 0 ? (
        <p>No registrations yet</p>
      ) : (
        teams.map((team, index) => (
          <div key={index} style={{ marginBottom: "15px" }}>
            <p><strong>Team:</strong> {team.teamName}</p>
            <p><strong>Leader:</strong> {team.leaderName}</p>
            <p><strong>College:</strong> {team.collegeName}</p>
            <p><strong>Email:</strong> {team.email}</p>
            <p><strong>Total Members:</strong> {team.totalMembers}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default Admin;