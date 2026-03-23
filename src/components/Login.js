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

/*React: Importa la librería principal de React para poder usar componentes y JSX.
useAuth: Es el hook de react-oidc-context que te permite acceder al estado de autenticación, como si el usuario está logueado, si hay un error, o si está cargando la autenticación.
auth: Al usar useAuth(), accedes a un objeto que contiene información sobre el estado de autenticación. Entre otras cosas, tiene:

auth.isLoading: Indica si la autenticación está en proceso.
auth.error: Si hubo un error durante el proceso de autenticación.
auth.isAuthenticated: Un valor booleano que indica si el usuario está autenticado.
auth.isLoading: Si la autenticación está en proceso, muestra un mensaje que dice "Loading...".
auth.error: Si ocurre un error durante el proceso de autenticación (por ejemplo, si algo falla en el servidor o en el proceso de login), muestra el mensaje de error.*/