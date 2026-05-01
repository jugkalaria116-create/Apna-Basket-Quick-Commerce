import React, { useState } from "react";
import "./Profile.css";

export default function Profile() {
  const [profile, setProfile] = useState({
    name: "Jug Kalaria",
    email: "jug@email.com",
    phone: "9876543210",
    dob: "",
    gender: ""
  });

  const [addresses, setAddresses] = useState([]);
  const [newAddress, setNewAddress] = useState({
    text: "",
    type: "Home"
  });

  const handleProfileChange = e => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const addAddress = () => {
    if (!newAddress.text.trim()) return;
    setAddresses([...addresses, { ...newAddress, id: Date.now() }]);
    setNewAddress({ text: "", type: "Home" });
  };

  const deleteAddress = id => {
    setAddresses(addresses.filter(addr => addr.id !== id));
  };

  return (
    <div className="container">

      {/* Profile Section */}
      <div className="card">
        <h2>Profile Information</h2>

        <div className="profile-grid">

          {/* Profile Image */}
          <div className="photo-box">
            <img
              src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
              alt="profile"
            />
          </div>

          {/* Form */}
          <div className="form">
            <input
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              placeholder="Full Name"
            />

            <input
              name="email"
              value={profile.email}
              onChange={handleProfileChange}
              placeholder="Email"
            />

            <input
              name="phone"
              value={profile.phone}
              onChange={handleProfileChange}
              placeholder="Phone"
            />

            <input
              name="dob"
              type="date"
              value={profile.dob}
              onChange={handleProfileChange}
            />

            <select
              name="gender"
              value={profile.gender}
              onChange={handleProfileChange}
            >
              <option value="">Gender (Optional)</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>

           <button className="btn btn-save">Save Profile</button>
          </div>

        </div>
      </div>

      {/* Address Book */}
      <div className="card">
        <h2>Address Book</h2>

        <div className="address-form">

          <textarea
            placeholder="Enter Address"
            value={newAddress.text}
            onChange={e =>
              setNewAddress({ ...newAddress, text: e.target.value })
            }
          />

          {/* row for spacing */}
          <div className="address-row">
            <select
              value={newAddress.type}
              onChange={e =>
                setNewAddress({ ...newAddress, type: e.target.value })
              }
            >
              <option>Home</option>
              <option>Office</option>
            </select>

            <button className="btn btn-add" onClick={addAddress}>
              Add Address
            </button>
          </div>

        </div>

        <div className="address-list">
          {addresses.length === 0 && (
            <p className="empty">No addresses added.</p>
          )}

          {addresses.map(addr => (
            <div className="address-card" key={addr.id}>
              <span className="badge">{addr.type}</span>

              <p>{addr.text}</p>

              <div className="actions">
                <button
                  className="delete"
                  onClick={() => deleteAddress(addr.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}