import ReactDOM from "react-dom/client"
import './index.css';

ReactDOM.createRoot(document.getElementById("root")).render(
  <div style={{ backgroundColor: "#282c34", padding: "20px" }}>
    {/* Header Section */}
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: "10px",
      width: "550px",
      height: "91px"
    }}>
      <img src="react-logo.png" width="40px" alt="React Logo" />
      <h2 style={{ color: "skyblue" }}>React Facts</h2>
    </div>

    {/* Body Section */}
    <div style={{
      width: "681px",
      height: "459px",
      marginTop: "20px"
    }}>
      <h1 style={{ color: "white" }}>Fun Facts about React</h1>
      <ul className="custom-list">
        <li>Was first released in 2013</li>
        <li>Was originally created by Jordan Walke</li>
        <li>Has well over 200k stars on GitHub</li>
        <li>Is maintained by Meta</li>
        <li>Powers thousands of enterprise apps including mobile apps</li>
      </ul>
    </div>
  </div>
);

ReactDOM.createRoot(document.getElementById("second-root"))
.render(
    );
