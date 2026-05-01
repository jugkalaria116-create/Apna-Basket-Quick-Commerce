import React, { useState } from "react";
import "./LocationDropdown.css";
import Swal from "sweetalert2";

const LocationDropdown = ({ onClose }) => {
  const [location, setLocation] = useState(
    localStorage.getItem("location") || ""
  );

  /* =========================
      DETECT LOCATION (GPS)
  ========================= */
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Geolocation not supported",
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = pos.coords;

        const loc = `Lat: ${coords.latitude.toFixed(4)}, Lng: ${coords.longitude.toFixed(4)}`;

        setLocation(loc);
        localStorage.setItem("location", loc);

        window.dispatchEvent(new Event("locationChanged"));

        Swal.fire({
          icon: "success",
          title: "Location Detected!",
          text: "Your current location has been saved",
          timer: 1500,
          showConfirmButton: false,
        });

        onClose();
      },
      () => {
        Swal.fire({
          icon: "error",
          title: "Permission Denied",
          text: "Please allow location access",
        });
      }
    );
  };

  /* =========================
      SAVE MANUAL LOCATION
  ========================= */
  const handleSave = () => {
    if (!location.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Empty Field",
        text: "Enter location first",
      });
      return;
    }

    localStorage.setItem("location", location);

    window.dispatchEvent(new Event("locationChanged"));

    Swal.fire({
      icon: "success",
      title: "Saved!",
      text: "Location saved successfully",
      timer: 1500,
      showConfirmButton: false,
    });

    onClose();
  };

  return (
    <div className="location-overlay">
      <div className="location-modal">
        <button className="close" onClick={onClose}>
          ✕
        </button>

        <h3>Change Location</h3>

        <div className="top-actions">
          <button className="detect-btn" onClick={handleDetectLocation}>
            Detect my location
          </button>

          <span className="or">OR</span>

          <input
            type="text"
            placeholder="Enter your location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="location-input"
          />

          <button className="save-btn" onClick={handleSave}>
            Save
          </button>
        </div>

        <h4>Your saved address</h4>

        <div className="saved-address">
          <div className="icon">🏠</div>
          <div>
            <strong>Home</strong>
            <p>{location || "No address selected"}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationDropdown;