import React from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import { useAuth } from "react-oidc-context";
import "./App.css";

function App() {
  const auth = useAuth();

  return (
    <div className="container">
      <h1>ReactWebProject</h1>
      {auth.isAuthenticated ? <Dashboard /> : <Login />}
    </div>
  );
}

export default App;