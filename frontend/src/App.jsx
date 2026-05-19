import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import API from "./services/api";

function Home() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    title: "",
    description: "",
    category: "",
    location: ""
  });

  const [message, setMessage] = useState("");
  const [aiResult, setAiResult] = useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const submitComplaint = async () => {

    try {

      await API.post("/complaints", formData);

      const ai = await API.post("/ai/analyze", {
        description: formData.description
      });

      setAiResult(`
Priority: ${ai.data.priority}

Department: ${ai.data.department}

Summary: ${ai.data.summary}

Response: ${ai.data.response}
`);

      setMessage("Complaint Submitted Successfully");

    } catch (error) {

      console.log(error);

      setMessage("Error submitting complaint");
    }
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        padding: "40px",
        fontFamily: "Arial"
      }}
    >

      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "40px"
        }}
      >

        <h1 style={{ color: "#38bdf8" }}>
          AI Complaint System
        </h1>

        <div>

          <Link
            to="/"
            style={navStyle}
          >
            Home
          </Link>

          <Link
            to="/complaints"
            style={navStyle}
          >
            Complaints
          </Link>

          <Link
            to="/login"
            style={navStyle}
          >
            Login
          </Link>

          <Link
            to="/register"
            style={navStyle}
          >
            Register
          </Link>

        </div>

      </nav>

      <div
        style={{
          display: "flex",
          justifyContent: "center"
        }}
      >

        <div
          style={{
            width: "500px",
            background: "#0f172a",
            padding: "30px",
            borderRadius: "15px"
          }}
        >

          <h2
            style={{
              textAlign: "center",
              marginBottom: "20px"
            }}
          >
            Register Complaint
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="title"
            placeholder="Complaint Title"
            onChange={handleChange}
            style={inputStyle}
          />

          <textarea
            name="description"
            placeholder="Complaint Description"
            onChange={handleChange}
            style={{
              ...inputStyle,
              height: "100px"
            }}
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            onChange={handleChange}
            style={inputStyle}
          />

          <button
            onClick={submitComplaint}
            style={{
              width: "100%",
              padding: "14px",
              background: "#38bdf8",
              border: "none",
              borderRadius: "10px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Submit Complaint
          </button>

          {
            message && (
              <p
                style={{
                  marginTop: "20px",
                  color: "#4ade80"
                }}
              >
                {message}
              </p>
            )
          }

          {
            aiResult && (
              <div
                style={{
                  marginTop: "20px",
                  background: "#1e293b",
                  padding: "20px",
                  borderRadius: "10px"
                }}
              >

                <h3 style={{ color: "#38bdf8" }}>
                  AI Analysis
                </h3>

                <pre
                  style={{
                    whiteSpace: "pre-wrap"
                  }}
                >
                  {aiResult}
                </pre>

              </div>
            )
          }

        </div>

      </div>

    </div>
  );
}

function Complaints() {

  const [complaints, setComplaints] = useState([]);
  const [location, setLocation] = useState("");

  const fetchComplaints = async () => {

    const res = await API.get("/complaints");

    setComplaints(res.data);
  };

  const searchComplaints = async () => {

    const res = await API.get(
      `/complaints/search/location?location=${location}`
    );

    setComplaints(res.data);
  };

  const updateStatus = async (id, status) => {

    await API.put(`/complaints/${id}`, {
      status
    });

    fetchComplaints();
  };

  const deleteComplaint = async (id) => {

    await API.delete(`/complaints/${id}`);

    fetchComplaints();
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        color: "white",
        padding: "40px"
      }}
    >

      <h1 style={{ color: "#38bdf8" }}>
        Complaint Status Management
      </h1>

      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          gap: "10px"
        }}
      >

        <button
          onClick={fetchComplaints}
          style={buttonStyle}
        >
          Load Complaints
        </button>

        <input
          type="text"
          placeholder="Search Location"
          onChange={(e) =>
            setLocation(e.target.value)
          }
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "none"
          }}
        />

        <button
          onClick={searchComplaints}
          style={buttonStyle}
        >
          Search
        </button>

      </div>

      {
        complaints.map((item) => (

          <div
            key={item._id}
            style={{
              background: "#1e293b",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "10px"
            }}
          >

            <h2>{item.title}</h2>

            <p>{item.description}</p>

            <p>
              <b>Category:</b> {item.category}
            </p>

            <p>
              <b>Location:</b> {item.location}
            </p>

            <p>
              <b>Status:</b> {item.status}
            </p>

            <select
              value={item.status}
              onChange={(e) =>
                updateStatus(
                  item._id,
                  e.target.value
                )
              }
              style={{
                padding: "10px",
                marginTop: "10px",
                borderRadius: "8px"
              }}
            >

              <option>Pending</option>
              <option>In Progress</option>
              <option>Resolved</option>

            </select>

            <button
              onClick={() =>
                deleteComplaint(item._id)
              }
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "8px",
                marginLeft: "10px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>

          </div>
        ))
      }

    </div>
  );
}

function Login() {

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const loginUser = async () => {

    try {

      const res = await API.post(
        "/auth/login",
        formData
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      setMessage("Login Successful");

    } catch (error) {

      setMessage("Invalid Credentials");
    }
  };

  return (

    <div style={pageStyle}>

      <div style={authCard}>

        <h1
          style={{
            color: "#38bdf8",
            marginBottom: "20px"
          }}
        >
          Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          onClick={loginUser}
          style={{
            ...buttonStyle,
            width: "100%"
          }}
        >
          Login
        </button>

        <p
          style={{
            marginTop: "15px",
            color: "#4ade80"
          }}
        >
          {message}
        </p>

      </div>

    </div>
  );
}

function Register() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const registerUser = async () => {

    try {

      await API.post(
        "/auth/register",
        formData
      );

      setMessage("Registration Successful");

    } catch (error) {

      setMessage("Registration Failed");
    }
  };

  return (

    <div style={pageStyle}>

      <div style={authCard}>

        <h1
          style={{
            color: "#38bdf8",
            marginBottom: "20px"
          }}
        >
          Register
        </h1>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          onClick={registerUser}
          style={{
            ...buttonStyle,
            width: "100%"
          }}
        >
          Register
        </button>

        <p
          style={{
            marginTop: "15px",
            color: "#4ade80"
          }}
        >
          {message}
        </p>

      </div>

    </div>
  );
}

const navStyle = {
  color: "white",
  marginRight: "20px",
  textDecoration: "none"
};

const pageStyle = {
  minHeight: "100vh",
  background: "#020617",
  color: "white",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "none",
  background: "#334155",
  color: "white"
};

const buttonStyle = {
  padding: "10px 20px",
  background: "#38bdf8",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

const authCard = {
  width: "400px",
  background: "#0f172a",
  padding: "30px",
  borderRadius: "12px",
  boxShadow: "0 0 20px rgba(0,0,0,0.4)"
};

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/complaints"
          element={<Complaints />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;