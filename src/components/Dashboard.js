import React from "react";
import { useAuth } from "react-oidc-context";

function Dashboard() {
  const auth = useAuth();

  const signOutRedirect = () => {
    const clientId = "3sg8rlj5ed7ms75egj7068ros";
    const logoutUri = "http://localhost:3000"; // Cambia si tu URL de logout es otra
    const cognitoDomain = "https://eu-central-17gambwwar.auth.eu-central-1.amazoncognito.com";

    window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`;
  };

  if (!auth.isAuthenticated) return <div className="message">No autorizado. Haz login.</div>;

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Email: {auth.user?.profile.email}</p>

      <div className="tokens">
        <pre>ID Token: {auth.user?.id_token}</pre>
        <pre>Access Token: {auth.user?.access_token}</pre>
        <pre>Refresh Token: {auth.user?.refresh_token}</pre>
      </div>

      <button onClick={() => auth.removeUser()}>Logout local</button>
      <button onClick={signOutRedirect}>Logout completo</button>
    </div>
  );
}

export default Dashboard;