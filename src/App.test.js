import React from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import { useAuth } from "react-oidc-context";

function App() {
  const auth = useAuth();

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Proyecto Cognito Login</h1>
      {auth.isAuthenticated ? <Dashboard /> : <Login />}
    </div>
  );
}

export default App;

//aaaa