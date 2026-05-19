function Complaints() {

  const [complaints, setComplaints] = useState([]);
  const [location, setLocation] = useState("");
  const user = JSON.parse(
  localStorage.getItem("user")
);


  const fetchComplaints = async () => {

    try {

      const res = await API.get("/complaints");

      setComplaints(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  const searchComplaints = async () => {

    try {

      const res = await API.get(
        `/complaints/search/location?location=${location}`
      );

      setComplaints(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  const updateStatus = async (id, status) => {

    try {

      await API.put(`/complaints/${id}`, {
        status
      });

      fetchComplaints();

    } catch (error) {

      console.log(error);
    }
  };

  const deleteComplaint = async (id) => {

    try {

      await API.delete(`/complaints/${id}`);

      fetchComplaints();

    } catch (error) {

      console.log(error);
    }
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

      <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px"
  }}
>

  <h2>
    Welcome {user?.name || "User"}
  </h2>

  <button
    onClick={() => {

      localStorage.clear();

      window.location.href = "/login";
    }}
    style={{
      background: "red",
      color: "white",
      border: "none",
      padding: "10px 20px",
      borderRadius: "8px",
      cursor: "pointer"
    }}
  >
    Logout
  </button>

</div>

<h1 style={{ color: "#38bdf8" }}>
  Complaint Status Management
</h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "25px",
          flexWrap: "wrap"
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
          placeholder="Search by Location"
          onChange={(e) => setLocation(e.target.value)}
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
        complaints.length === 0 && (
          <p>No Complaints Found</p>
        )
      }

      {
        complaints.map((item) => (

          <div
            key={item._id}
            style={{
              background: "#1e293b",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "10px",
              boxShadow: "0 0 10px rgba(0,0,0,0.4)"
            }}
          >

            <h2 style={{ color: "#38bdf8" }}>
              {item.title}
            </h2>

            <p>
              <b>Description:</b> {item.description}
            </p>

            <p>
              <b>Category:</b> {item.category}
            </p>

            <p>
              <b>Location:</b> {item.location}
            </p>

            <p>
              <b>Status:</b> {item.status}
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "15px",
                flexWrap: "wrap"
              }}
            >

              <select
                value={item.status}
                onChange={(e) =>
                  updateStatus(item._id, e.target.value)
                }
                style={{
                  padding: "10px",
                  borderRadius: "8px",
                  border: "none"
                }}
              >

                <option value="Pending">
                  Pending
                </option>

                <option value="In Progress">
                  In Progress
                </option>

                <option value="Resolved">
                  Resolved
                </option>

              </select>

              <button
                onClick={() =>
                  deleteComplaint(item._id)
                }
                style={{
                  background: "#ef4444",
                  color: "white",
                  border: "none",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  cursor: "pointer"
                }}
              >
                Delete
              </button>

            </div>

          </div>
        ))
      }

    </div>
  );
}