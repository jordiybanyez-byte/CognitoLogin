import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import { ProtectedRoute } from "./components/ProtectedRoute";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="*" 
          element={<Navigate to="/dashboard" replace />} 
        />
      </Routes>
    </Router>
  );
}

export default App;

/*auth: Usamos el hook useAuth() para obtener información sobre el estado de autenticación. Este hook devuelve un objeto que contiene:
auth.isAuthenticated: Un valor booleano que indica si el usuario está autenticado o no.
auth.user: Información del usuario autenticado (si lo está).
{auth.isAuthenticated ? <Dashboard /> : <Login />}: Aquí es donde se hace la magia. Usamos un operador ternario para decidir qué componente mostrar.
Si auth.isAuthenticated es true (el usuario está autenticado), se muestra el componente Dashboard.
Si auth.isAuthenticated es false (el usuario no está autenticado), se muestra el componente Login.

Esto es lo que permite que la aplicación muestre:

El Dashboard solo si el usuario ha iniciado sesión correctamente.
El Login si el usuario no está autenticado
El código se envuelve en un contenedor con clase container, que probablemente está definido en el archivo App.css para darle estilos a la aplicación.
El título ReactWebProject es solo un encabezado.
Este componente App tiene como objetivo gestionar la navegación de la aplicación según el estado de autenticación:

Si el usuario está autenticado, muestra el componente Dashboard.
Si el usuario no está autenticado, muestra el componente Login.

Así, la aplicación tiene una lógica simple para mostrar diferentes pantallas dependiendo de si el usuario ha iniciado sesión o no.*/