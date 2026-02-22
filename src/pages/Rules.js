import rulesImg from "../images/rules.jpg.jpg";

function Rules() {
  return (
    <div className="container">
      <h2>Hackathon Rules</h2>

      <img 
        src={rulesImg} 
        alt="Rules Banner" 
        className="page-image"
      />

      <ul>
        <li>Team size: 2-4 members</li>
        <li>No plagiarism allowed</li>
        <li>Duration: 24 hours</li>
        <li>Bring your own laptops</li>
      </ul>
    </div>
  );
}

export default Rules;