import "./App.css";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const token = localStorage.getItem("token");

  return (
    <div className="container">
      <div className="header">
        <h1>Prime Trade Task Management System</h1>
        <p>Backend Developer Internship Assignment</p>
      </div>

      {!token ? (
        <>
          <div className="section">
            <Register />
          </div>

          <div className="section">
            <Login />
          </div>
        </>
      ) : (
        <div className="section">
          <Dashboard />
        </div>
      )}
    </div>
  );
}

export default App;
