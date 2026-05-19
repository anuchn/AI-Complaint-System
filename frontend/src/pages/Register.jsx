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

    setMessage(
      "Registration Successful Redirecting..."
    );

    // Redirect to login
    setTimeout(() => {

      window.location.href = "/login";

    }, 1000);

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