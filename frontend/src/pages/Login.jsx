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

    // Save token
    localStorage.setItem(
      "token",
      res.data.token
    );

    // Save user
    localStorage.setItem(
      "user",
      JSON.stringify(res.data.user)
    );

    setMessage("Login Successful");

    // REDIRECT
    window.location.href = "/complaints";

  } catch (error) {

    console.log(error);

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