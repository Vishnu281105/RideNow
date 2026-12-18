import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [role, setRole] = useState("Rider");
  const [vehicleType, setVehicleType] = useState("Bike");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function fetchBookings() {
    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/user/${loggedInUser.id}`
      );
      const data = await response.json();

      if (response.ok) setBookings(data);
    } catch (error) {
      console.log("Error fetching bookings:", error);
    }
  }

  async function fetchAllBookings() {
    try {
      const response = await fetch(
        "http://localhost:5000/api/bookings/all"
      );
      const data = await response.json();

      if (response.ok) setBookings(data);
    } catch (error) {
      console.log("Error fetching all bookings:", error);
    }
  }

  async function fetchAllUsers() {
    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/all"
      );
      const data = await response.json();

      if (response.ok) {
        setAllUsers(data);
      } else {
        console.log(data);
      }
    } catch (error) {
      console.log("Error fetching users:", error);
    }
  }

  async function fetchAdminBookings() {
    try {
      const response = await fetch(
        "http://localhost:5000/api/bookings/admin/all"
      );
      const data = await response.json();

      if (response.ok) setBookings(data);
    } catch (error) {
      console.log("Error fetching admin bookings:", error);
    }
  }

  function openPage(selectedPage) {
    setPage(selectedPage);
    setName("");
    setEmail("");
    setPassword("");
    setMessage("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("Please wait...");

    const endpoint = page === "login" ? "login" : "register";

    const body =
      page === "login"
        ? { email, password, role }
        : { name, email, password, role };

    try {
      const response = await fetch(
        `http://localhost:5000/api/auth/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(body)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Something went wrong");
        return;
      }

      if (page === "login") {
        setLoggedInUser(data.user);

        if (data.user.role === "Admin") {
          setPage("admindashboard");
          fetchAllUsers();
          fetchAdminBookings();
        } else if (data.user.role === "Driver") {
          setPage("driverdashboard");
        } else {
          setPage("dashboard");
        }

        setMessage("");
      } else {
        setMessage("Registration successful!");
        setPage("login");
        setPassword("");
      }
    } catch (error) {
      setMessage("Cannot connect to server. Check backend.");
    }
  }

  async function updateBooking(bookingId, status) {
    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/update/${bookingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ status })
        }
      );

      if (response.ok) {
        alert(`Booking ${status}!`);
        fetchAllBookings();
      } else {
        alert("Unable to update booking");
      }
    } catch (error) {
      alert("Cannot connect to backend");
    }
  }

  function logout() {
    setLoggedInUser(null);
    setBookings([]);
    setAllUsers([]);
    openPage("home");
  }

  const services = [
    { value: "Bike", label: "Bike Rides", icon: "🏍️" },
    { value: "Cab", label: "Car Booking", icon: "🚗" },
    { value: "Bus", label: "Bus Tickets", icon: "🚌" }
  ];

  return (
    <div className="app sunset-theme">

      {/* NAVBAR */}

      <nav className="navbar">
        <h2 onClick={() => openPage("home")}>
          🚗 RideNow
        </h2>

        <div className="nav-links">
          <button onClick={() => openPage("home")}>Home</button>
          <button onClick={() => openPage("login")}>Login</button>
          <button onClick={() => openPage("register")}>Register</button>
        </div>
      </nav>

      {/* HOME PAGE */}

      {page === "home" && (
        <>
          <section className="hero">
            <div className="hero-content">
              <span className="hero-tag">WELCOME TO RIDENOW</span>
              <h1>Your Journey,<br />Our Priority.</h1>
              <p>
                Book bikes, cars and bus tickets easily
                with RideNow. Travel safely and comfortably.
              </p>
              <button onClick={() => openPage("login")}>
                Get Started →
              </button>
            </div>

            <div className="hero-visual">
              <span>🚗</span>
              <div>Easy Booking • Safe Travel</div>
            </div>
          </section>

          <section className="services home-services">
  <h2>Our Services</h2>
  <p className="section-description">
    Choose your preferred travel service
  </p>

  <div className="home-service-grid">
    <div className="service-card animated-card">
      <span className="service-icon">🏍️</span>
      <h3>Bike Rides</h3>
      <p>Quick and easy bike rides</p>
    </div>

    <div className="service-card animated-card">
      <span className="service-icon">🚗</span>
      <h3>Car Rides</h3>
      <p>Comfortable city travel</p>
    </div>

    <div className="service-card animated-card">
      <span className="service-icon">🚌</span>
      <h3>Bus Tickets</h3>
      <p>Book your bus tickets easily</p>
    </div>
  </div>

  <button
    className="create-account-btn"
    onClick={() => openPage("register")}
  >
    Create Account
  </button>
</section>
          <section className="why-section">
            <h2>Why Choose RideNow?</h2>

            <div className="why-grid">
              <div className="why-card">
                <span>⚡</span>
                <h3>Quick Booking</h3>
                <p>Book your ride in just a few steps.</p>
              </div>

              <div className="why-card">
                <span>🛡️</span>
                <h3>Safe Travel</h3>
                <p>Enjoy a comfortable travel experience.</p>
              </div>

              <div className="why-card">
                <span>💰</span>
                <h3>Easy Access</h3>
                <p>Choose the service you need.</p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* DRIVER DASHBOARD */}

      {page === "driverdashboard" &&
        loggedInUser &&
        loggedInUser.role === "Driver" && (
          <section className="dashboard-page">
            <h1>Welcome, {loggedInUser.name}!</h1>
            <h2>Driver Dashboard</h2>

            <button onClick={fetchAllBookings}>
              View Available Bookings
            </button>

            <h2 className="sub-heading">Available Bookings</h2>

            {bookings.length === 0 ? (
              <p>No available bookings.</p>
            ) : (
              <div className="admin-booking-grid">
                {bookings.map((booking) => (
                  <div className="admin-booking-card" key={booking._id}>
                    <h3>{booking.vehicleType}</h3>
                    <p>Pickup: {booking.pickup}</p>
                    <p>Destination: {booking.destination}</p>
                    <p>Status: {booking.status}</p>

                    {booking.status === "Pending" && (
                      <div className="action-buttons">
                        <button
                          onClick={() =>
                            updateBooking(booking._id, "Accepted")
                          }
                        >
                          Accept
                        </button>

                        <button
                          className="danger-btn"
                          onClick={() =>
                            updateBooking(booking._id, "Rejected")
                          }
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            <p>Welcome to RIDE NOW Driver Panel</p>

            <button onClick={logout}>Logout</button>
          </section>
        )}

      {/* ADMIN DASHBOARD */}

      {page === "admindashboard" &&
        loggedInUser &&
        loggedInUser.role === "Admin" && (
          <section className="dashboard-page admin-dashboard">
            <h1>Welcome, {loggedInUser.name}!</h1>
            <h2>Admin Dashboard</h2>

            <div className="admin-sidebar">
              <h2>RIDE NOW ADMIN</h2>

              <button onClick={() => window.scrollTo(0, 0)}>
                Dashboard
              </button>

              <button
                onClick={() => {
                  fetchAllUsers();
                  document.getElementById("admin-users")?.scrollIntoView({
                    behavior: "smooth"
                  });
                }}
              >
                Manage Users
              </button>

              <button
                onClick={async () => {
                  await fetchAdminBookings();
                  document.getElementById("admin-bookings")?.scrollIntoView({
                    behavior: "smooth"
                  });
                }}
              >
                View All Bookings
              </button>
            </div>

            <div className="service-grid">
              <div className="service-card">
                <h3>Total Users</h3>
                <h1>{allUsers.length}</h1>
              </div>

              <div className="service-card">
                <h3>Total Bookings</h3>
                <h1>{bookings.length}</h1>
              </div>

              <div className="service-card">
                <h3>Total Riders</h3>
                <h1>{allUsers.filter(user => user.role === "Rider").length}</h1>
              </div>

              <div className="service-card">
                <h3>Total Drivers</h3>
                <h1>{allUsers.filter(user => user.role === "Driver").length}</h1>
              </div>
            </div>

            <button onClick={fetchAllUsers}>
              View All Users
            </button>

            <h2 id="admin-users" className="sub-heading">
              All Registered Users
            </h2>

            {allUsers.length === 0 ? (
              <p>No users found.</p>
            ) : (
              <div className="admin-user-grid">
                {allUsers.map((user) => (
                  <div className="admin-user-card" key={user._id}>
                    <h3>{user.name}</h3>
                    <p>Email: {user.email}</p>
                    <p>Role: {user.role}</p>
                  </div>
                ))}
              </div>
            )}

            <h2 id="admin-bookings" className="sub-heading">
              All Bookings
            </h2>

            <button onClick={fetchAdminBookings}>
              Refresh Bookings
            </button>

            {bookings.length === 0 ? (
              <p>No bookings found.</p>
            ) : (
              <div className="admin-booking-grid">
                {bookings.map((booking) => (
                  <div className="admin-booking-card" key={booking._id}>
                    <h3>{booking.vehicleType}</h3>
                    <p>Pickup: {booking.pickup}</p>
                    <p>Destination: {booking.destination}</p>
                    <p>Status: {booking.status}</p>
                    <p>User: {booking.userId?.name || "Unknown"}</p>
                  </div>
                ))}
              </div>
            )}

            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </section>
        )}

      {/* RIDER DASHBOARD */}

      {page === "dashboard" && loggedInUser && (
        <section className="dashboard-page">
          <h1>Welcome, {loggedInUser.name}!</h1>
          <h2>Rider Dashboard</h2>
          <p>Choose your service</p>

          <div className="service-grid">
            {services.map((service) => (
              <div
                className="service-card clickable-card"
                key={service.value}
                onClick={() => {
                  setVehicleType(service.value);
                  setBookingMessage("");
                  setPage("booking");
                }}
              >
                <span className="service-icon">{service.icon}</span>
                <h3>{service.label}</h3>
                <p>Book Now →</p>
              </div>
            ))}
          </div>

          <div className="dashboard-actions">
            <button
              onClick={() => {
                fetchBookings();
                setPage("mybookings");
              }}
            >
              My Bookings
            </button>

            <button className="danger-btn" onClick={logout}>
              Logout
            </button>
          </div>
        </section>
      )}

      {/* MY BOOKINGS */}

      {page === "mybookings" && (
        <section className="dashboard-page">
          <h1>My Bookings</h1>
          <h2>Active Bookings</h2>

          {bookings.filter(
            booking => booking.status === "Pending"
          ).length === 0 ? (
            <p>No active bookings found.</p>
          ) : (
            <div className="service-grid">
              {bookings
                .filter(booking => booking.status === "Pending")
                .map((booking) => (
                  <div className="booking-card" key={booking._id}>
                    <h3>{booking.vehicleType}</h3>
                    <p><strong>Pickup:</strong> {booking.pickup}</p>
                    <p><strong>Destination:</strong> {booking.destination}</p>
                    <p><strong>Status:</strong> {booking.status}</p>
                    <p>
                      <strong>Date:</strong>{" "}
                      {new Date(booking.createdAt).toLocaleDateString()}
                    </p>

                    <button
                      className="danger-btn"
                      onClick={async () => {
                        try {
                          const response = await fetch(
                            `http://localhost:5000/api/bookings/cancel/${booking._id}`,
                            { method: "DELETE" }
                          );

                          const data = await response.json();

                          if (response.ok) {
                            alert("Booking cancelled successfully!");
                            fetchBookings();
                          } else {
                            alert(data.message);
                          }
                        } catch (error) {
                          alert("Cannot connect to backend");
                        }
                      }}
                    >
                      Cancel Booking
                    </button>
                  </div>
                ))}
            </div>
          )}

          <h2 className="sub-heading">Cancelled Bookings</h2>

          {bookings.filter(
            booking => booking.status === "Cancelled"
          ).length === 0 ? (
            <p>No cancelled bookings.</p>
          ) : (
            <div className="service-grid">
              {bookings
                .filter(booking => booking.status === "Cancelled")
                .map((booking) => (
                  <div className="booking-card" key={booking._id}>
                    <h3>{booking.vehicleType}</h3>
                    <p>Pickup: {booking.pickup}</p>
                    <p>Destination: {booking.destination}</p>
                    <p>Status: {booking.status}</p>
                  </div>
                ))}
            </div>
          )}

          <button onClick={() => setPage("dashboard")}>
            Back to Dashboard
          </button>
        </section>
      )}

      {/* BOOKING PAGE */}

      {page === "booking" && (
        <section className="auth-container">
          <div className="auth-card">
            <h1>{vehicleType === "Cab" ? "Car" : vehicleType} Booking</h1>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBookingMessage("Please wait...");

                try {
                  const response = await fetch(
                    "http://localhost:5000/api/bookings/create",
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json"
                      },
                      body: JSON.stringify({
                        userId: loggedInUser.id,
                        vehicleType,
                        pickup,
                        destination
                      })
                    }
                  );

                  const data = await response.json();

                  if (!response.ok) {
                    setBookingMessage(data.message || "Booking failed");
                    return;
                  }

                  setBookingMessage("Booking successful!");
                  setPickup("");
                  setDestination("");
                } catch (error) {
                  setBookingMessage("Cannot connect to backend");
                }
              }}
            >
              <label>Pickup Location</label>
              <input
                type="text"
                placeholder="Enter pickup location"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                required
              />

              <label>Destination</label>
              <input
                type="text"
                placeholder="Enter destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
              />

              <button type="submit" className="submit-btn">
                Book Now
              </button>

              {bookingMessage && <p className="form-message">{bookingMessage}</p>}
            </form>

            <button
              className="secondary-btn"
              onClick={() => setPage("dashboard")}
            >
              Back to Dashboard
            </button>
          </div>
        </section>
      )}

      {/* LOGIN AND REGISTER */}

      {(page === "login" || page === "register") && (
        <section className="auth-container">
          <div className="auth-card">
            <h1>
              {page === "login" ? "Welcome Back!" : "Create Account"}
            </h1>

            <p className="auth-description">
              {page === "login"
                ? "Login to your RideNow account"
                : "Register with RideNow"}
            </p>

            <form onSubmit={handleSubmit}>
              <label>Select Your Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option>Rider</option>
                <option>Driver</option>
                <option>Bus Operator</option>
                <option>Admin</option>
                </select>
              {page === "register" && (
                <>
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </>
              )}

              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />

              <button className="submit-btn" type="submit">
                {page === "login" ? "Login" : "Register"}
              </button>
            </form>

            {message && <p className="form-message">{message}</p>}

            <p className="switch-text">
              {page === "login"
                ? "Don't have an account?"
                : "Already have an account?"}

              <button
                className="text-btn"
                onClick={() =>
                  openPage(page === "login" ? "register" : "login")
                }
              >
                {page === "login" ? "Register" : "Login"}
              </button>
            </p>
          </div>
        </section>
      )}

      {/* FOOTER */}

      <footer>
        <p>© 2026 RideNow. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
export default App;