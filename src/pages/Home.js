import hackathonImg from "../images/hackathon.jpg.jpg";

function Home() {
  return (
    <div className="container">
      <h2>Welcome to Internal Hackathon 2026</h2>

      <img 
        src={hackathonImg} 
        alt="Hackathon Event" 
        className="page-image"
      />

      <p>
        Participate in our exciting 24-hour coding challenge.
        Build innovative solutions, collaborate with teammates,
        and win exciting prizes.
      </p>
    </div>
  );
}

export default Home;