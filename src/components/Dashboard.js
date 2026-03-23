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

/*signOutRedirect: Esta función es para redirigir al usuario a la página de logout de Amazon Cognito para cerrar la sesión de manera completa.
clientId: El ID del cliente que has configurado en Amazon Cognito.
logoutUri: La URL a la que el usuario será redirigido después de hacer logout (en este caso es localhost:3000, pero puedes cambiarlo).
cognitoDomain: La URL de tu dominio de Cognito, que es la que provee el servicio de autenticación.

Lo que hace esta función es construir una URL de logout, redirigiendo al usuario a Cognito para que cierre sesión de manera completa.
Email: Muestra el correo electrónico del usuario autenticado (auth.user?.profile.email).
Tokens: Muestra los tokens (ID Token, Access Token, Refresh Token) que se obtuvieron al autenticar al usuario. Los tokens son importantes para realizar llamadas autenticadas a APIs.
Botones:
Logout local: Al hacer clic, llama a auth.removeUser(), que elimina la información del usuario de la aplicación (logout solo a nivel local).
Logout completo: Al hacer clic, redirige al usuario a la página de logout de Cognito, donde se hace el logout completo.*/