function NotFound() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      textAlign: "center"
    }}>
      <h1 style={{ fontSize: "80px", margin: 0 }}>404</h1>
      <p style={{ fontSize: "24px", margin: 0 }}>Not Found</p>
    </div>
  );
}

export default NotFound;
