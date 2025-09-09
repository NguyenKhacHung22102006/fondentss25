function Register() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      background: "#f9f9f9"
    }}>
      <div style={{
        background: "#fff",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        width: "350px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Create account
        </h2>

        <div style={{ marginBottom: "15px" }}>
          <label>Your email</label>
          <input
            type="email"
            placeholder="name@company.com"
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
              marginTop: "5px"
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
              marginTop: "5px"
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>Confirm password</label>
          <input
            type="password"
            placeholder="••••••••"
            style={{
              width: "100%",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "6px",
              marginTop: "5px"
            }}
          />
        </div>

        <button
          style={{
            width: "100%",
            padding: "10px",
            background: "#2563eb",
            color: "#fff",
            fontWeight: "bold",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Create an account
        </button>

        <p style={{ marginTop: "15px", textAlign: "center", fontSize: "14px" }}>
          Already have an account?{" "}
          <a href="/login" style={{ color: "#2563eb", fontWeight: "bold" }}>
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}

export default Register;
