import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const places = [
  { name: "Paris", lat: 48.8566, lng: 2.3522 },
  { name: "London", lat: 51.5072, lng: -0.1276 },
  { name: "New York", lat: 40.7128, lng: -74.006 },
  { name: "Tokyo", lat: 35.6762, lng: 139.6503 },
  { name: "Sydney", lat: -33.8688, lng: 151.2093 },
  { name: "Dubai", lat: 25.276987, lng: 55.296249 },
  { name: "Rome", lat: 41.9028, lng: 12.4964 },
  { name: "Barcelona", lat: 41.3851, lng: 2.1734 },
  { name: "Cairo", lat: 30.0444, lng: 31.2357 },
  { name: "Cape Town", lat: -33.9249, lng: 18.4241 },
  { name: "Toronto", lat: 43.65107, lng: -79.347015 },
  { name: "Berlin", lat: 52.52, lng: 13.405 },
  { name: "Moscow", lat: 55.7558, lng: 37.6173 },
  { name: "Los Angeles", lat: 34.0522, lng: -118.2437 },
  { name: "Rio de Janeiro", lat: -22.9068, lng: -43.1729 },
  { name: "Istanbul", lat: 41.0082, lng: 28.9784 },
  { name: "Singapore", lat: 1.3521, lng: 103.8198 },
  { name: "Bangkok", lat: 13.7563, lng: 100.5018 },
  { name: "Hong Kong", lat: 22.3193, lng: 114.1694 },
  { name: "San Francisco", lat: 37.7749, lng: -122.4194 }
];

export default function Home() {
  const navigate = useNavigate();
  const [destination, setDestination] = React.useState("");
  const [startDate, setStartDate] = React.useState("");
  const [endDate, setEndDate] = React.useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!destination || !startDate || !endDate) return;

    const selectedPlace = places.find((p) => p.name === destination);

    navigate("/destinationpage", {
      state: { destination: selectedPlace, startDate, endDate }
    });
  }

  return (
    <div className="landing-container">
      <div className="home">
        <video autoPlay loop muted playsInline className="background-video">
          <source src="/assets/bgVid.mp4" type="video/mp4" />
        </video>
        <section className="hero">
          <div className="hero-content">
            <h2>Let's Plan Your Trips</h2>
            <h1>Together...</h1>
            <p>Live your best moments</p>

            <form className="search-form" onSubmit={handleSubmit}>
              {/* Dropdown of predefined destinations */}
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
                className="input-value"
              >
                <option value="">Select Destination</option>
                {places.map((place) => (
                  <option key={place.name} value={place.name}>
                    {place.name}
                  </option>
                ))}
              </select>

              {/* Floating label date inputs */}
              <div className="input-group">
                <input
                  type="date"
                  id="start-date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]} // disable past dates
                  required
                />
                <label
                  htmlFor="start-date"
                  className={startDate ? "filled" : ""}
                >
                  Start Date:
                </label>
              </div>

              <div className="input-group">
                <input
                  type="date"
                  id="end-date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate || new Date().toISOString().split("T")[0]} // ensure end date ≥ start date
                  required
                />
                <label
                  htmlFor="end-date"
                  className={endDate ? "filled" : ""}
                >
                  End Date:
                </label>
              </div>

              <button type="submit">Search</button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
