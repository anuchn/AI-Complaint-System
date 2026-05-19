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
          alignItems: "center",
          marginBottom: "40px"
        }}
      >

        <h1 style={{ color: "#38bdf8" }}>
          AI Complaint System
        </h1>

        <div
          style={{
            display: "flex",
            gap: "20px"
          }}
        >

          <Link to="/" style={navStyle}>
            Home
          </Link>

          <Link to="/complaints" style={navStyle}>
            Complaints
          </Link>

          <Link to="/login" style={navStyle}>
            Login
          </Link>

          <Link to="/register" style={navStyle}>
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
            width: "550px",
            background: "#0f172a",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0 0 20px rgba(0,0,0,0.4)"
          }}
        >

          <h2
            style={{
              textAlign: "center",
              marginBottom: "25px",
              color: "#38bdf8"
            }}
          >
            Register Complaint
          </h2>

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
              height: "120px"
            }}
          />

          <input
            type="text"
            name="category"
            placeholder="Complaint Category"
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
              cursor: "pointer",
              marginTop: "10px"
            }}
          >
            Submit Complaint
          </button>

          {
            message && (

              <p
                style={{
                  marginTop: "20px",
                  color: "#4ade80",
                  fontWeight: "bold"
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
                  marginTop: "25px",
                  background: "#1e293b",
                  padding: "20px",
                  borderRadius: "10px"
                }}
              >

                <h3
                  style={{
                    color: "#38bdf8",
                    marginBottom: "15px"
                  }}
                >
                  AI Analysis
                </h3>

                <pre
                  style={{
                    whiteSpace: "pre-wrap",
                    color: "white",
                    lineHeight: "1.6"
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