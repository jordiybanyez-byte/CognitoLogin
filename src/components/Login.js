import React from "react";
import { useAuth } from "react-oidc-context";

function Login() {
  const auth = useAuth();

  if (auth.isLoading) return <div className="message">Loading...</div>;
  if (auth.error) return <div className="message">Error: {auth.error.message}</div>;

  if (auth.isAuthenticated) {
    return <div>Ya estás logueado.</div>;
  }

  return (
    <div>
      <h2>Inicia sesión</h2>
      <button onClick={() => auth.signinRedirect()}>Login</button>
    </div>
  );
}

export default Login;