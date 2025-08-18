import { useState, useEffect } from "react";

const IfConnectedUser = () => {
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Je vérifie une fois au montage si le token est présent
    const token = localStorage.getItem("token");
    setIsConnected(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    location.reload(); // Je m'assure que l'état est mis à jour
    window.location.reload("/"); // Pour rafraîchir la page après déconnexion
  };

  return (
    <div className="user-status">
      {isConnected ? "Connecté" : "Non connecté"}

      {isConnected && (
        <button onClick={handleLogout} className="isconnected">
          Déconnexion
        </button>
      )}
    </div>
  );
};

export default IfConnectedUser;
