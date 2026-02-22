function Tickets() {
  const handleBooking = () => {
    alert("Ticket Booked Successfully!");
  };

  return (
    <div className="container">
      <h2>Book Tickets</h2>

      <select>
        <option>General - ₹200</option>
        <option>Premium - ₹500</option>
      </select>

      <button onClick={handleBooking}>Book Now</button>
    </div>
  );
}

export default Tickets;