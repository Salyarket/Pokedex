import React, { useState, useEffect } from "react";

const TestAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Vérifie à chaque rendu initial si token est présent
    const token = localStorage.getItem("token");
    setIsAuthenticated(!!token);
  }, []);

  const login = () => {
    localStorage.setItem("token", "mon-token-exemple");
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  return (
    <div>
      <h2>{isAuthenticated ? "Connecté" : "Déconnecté"}</h2>

      {isAuthenticated ? (
        <>
          <button>Créer</button>
          <button>Modifier</button>
          <button>Supprimer</button>
          <button onClick={logout}>Déconnexion</button>
        </>
      ) : (
        <button onClick={login}>Connexion</button>
      )}
    </div>
  );
};

export default TestAuth;
