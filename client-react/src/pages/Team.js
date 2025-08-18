import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Pour la navigation vers une autre page

const Team = () => {
  const [teams, setTeams] = useState([]);
  const [newTeam, setNewTeam] = useState({ name: "", description: "" });
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = () => {
    axios
      .get("http://localhost:5000/team")
      .then((res) => setTeams(res.data))
      .catch((err) => console.error("Erreur API :", err));
  };

  const handleAddTeam = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    axios
      .post("http://localhost:5000/team", newTeam, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        setNewTeam({ name: "", description: "" });
        fetchTeams();
      })
      .catch((err) => console.error("Erreur ajout:", err));
  };

  const handleDeleteTeam = (id) => {
    const token = localStorage.getItem("token");
    axios
      .delete(`http://localhost:5000/team/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        console.log("Suppression réussie");
        fetchTeams();
      })
      .catch((err) => {
        console.error("Erreur suppression:", err.response || err);
        alert(
          "Erreur suppression : " + (err.response?.data?.message || err.message)
        );
      });
  };

  return (
    <div className="container-cards-teams">
      <h2>Liste des équipes</h2>

      <ul className="card-team">
        {teams.map((t) => (
          <li key={t.id}>
            {" "}
            <span
              style={{
                fontWeight: "bolder",
                textTransform: "uppercase",
                color: "#ff4b2b", // pour le texte en blanc
              }}
            >
              {t.name}
            </span>
            <br />
            <span style={{ fontStyle: "italic" }}>{t.description}</span> <br />
            <p
              className="text-card-team"
              onClick={() => navigate(`/team/${t.id}/pokemons`)}
              style={{ cursor: "pointer" }}
            >
              Voir les Pokémons de l'équipe
            </p>
            {/* Bouton supprimer affiché seulement si connecté */}
            {token && (
              <button
                className="button-team-card"
                onClick={() => handleDeleteTeam(t.id)}
              >
                Supprimer
              </button>
            )}
          </li>
        ))}
      </ul>

      {/* Formulaire d'ajout affiché seulement si connecté */}
      {token && (
        <form className="formadd" onSubmit={handleAddTeam}>
          <h2>Créer une nouvelle équipe</h2>
          <input
            type="text"
            placeholder="Nom de l'équipe"
            value={newTeam.name}
            onChange={(e) => setNewTeam({ ...newTeam, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Description"
            value={newTeam.description}
            onChange={(e) =>
              setNewTeam({ ...newTeam, description: e.target.value })
            }
            required
          />
          <button type="submit">Créer</button>
        </form>
      )}
    </div>
  );
};

export default Team;
