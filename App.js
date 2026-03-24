import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

// Navbar
function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>🎓 SMS</h2>
      <div>
        <Link style={styles.link} to="/">Home</Link>
        <Link style={styles.link} to="/register">Register</Link>
        <Link style={styles.link} to="/login">Login</Link>
        <Link style={styles.link} to="/about">About</Link>
        <Link style={styles.link} to="/contact">Contact</Link>
      </div>
    </nav>
  );
}

// Home
function Home() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Student Management System</h1>
        <p style={styles.text}>Welcome to the student portal 🚀</p>
      </div>
    </div>
  );
}

// Register
function Register() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    localStorage.setItem("user", JSON.stringify({ email, password }));
    alert("Registered Successfully ✅");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Register</h2>
        <form style={styles.form} onSubmit={handleSubmit}>
          <input name="email" style={styles.input} type="email" placeholder="Email" required />
          <input name="password" style={styles.input} type="password" placeholder="Password" required />
          <button style={styles.buttonBlue}>Submit</button>
        </form>
      </div>
    </div>
  );
}

// Login
function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser && email === storedUser.email && password === storedUser.password) {
      alert("Login Successful ✅");
      navigate("/");
    } else {
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Login</h2>
        <form style={styles.form} onSubmit={handleLogin}>
          <input name="email" style={styles.input} type="email" placeholder="Email" required />
          <input name="password" style={styles.input} type="password" placeholder="Password" required />
          <button style={styles.buttonGreen}>Login</button>
        </form>
      </div>
    </div>
  );
}

// About
function About() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>About</h2>
        <p style={styles.text}>
          This system helps manage student records efficiently.
        </p>
      </div>
    </div>
  );
}

// Contact
function Contact() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Contact</h2>
        <p style={styles.text}>📧 support@studentms.com</p>
      </div>
    </div>
  );
}

// Styles
const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "linear-gradient(90deg, #4facfe, #00f2fe)",
    color: "white",
  },
  logo: { margin: 0 },
  link: {
    margin: "0 10px",
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
  },
  container: {
    height: "90vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #e0eafc, #cfdef3)",
  },
  card: {
    background: "white",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
    width: "350px",
  },
  heading: { marginBottom: "15px" },
  text: { color: "#555" },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  buttonBlue: {
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#4facfe",
    color: "white",
    cursor: "pointer",
  },
  buttonGreen: {
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: "#43e97b",
    color: "white",
    cursor: "pointer",
  },
};

// App
export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}