import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix marker icon issue with Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// Helper function to format dates
function formatDate(dateString) {
  const date = new Date(dateString);

  const day = date.getDate();
  const month = date.toLocaleString("en-US", { month: "short" });
  const year = date.getFullYear();

  // Add suffix (st, nd, rd, th)
  const suffix =
    day % 10 === 1 && day !== 11
      ? "st"
      : day % 10 === 2 && day !== 12
      ? "nd"
      : day % 10 === 3 && day !== 13
      ? "rd"
      : "th";

  return `${day}${suffix} ${month}, ${year}`;
}

export default function DestinationPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = location;

  if (!state || !state.destination) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2>No destination selected</h2>
        <button onClick={() => navigate("/")}>Go Back</button>
      </div>
    );
  }

  const { destination, startDate, endDate } = state;

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Trip to {destination.name}</h1>
      
      {/* Labels for dates */}
      <p>
        <label><strong>Start Date:</strong></label> {formatDate(startDate)}
      </p>
      <p>
        <label><strong>End Date:</strong></label> {formatDate(endDate)}
      </p>

      {/* Map */}
      <MapContainer
        center={[destination.lat, destination.lng]}
        zoom={10}
        style={{ height: "500px", width: "100%", marginTop: "1rem" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={[destination.lat, destination.lng]}>
          <Popup>{destination.name}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}
