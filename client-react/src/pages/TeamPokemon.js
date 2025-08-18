import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Pour la navigation vers une autre page
import { useParams } from "react-router-dom"; // Pour la détection de l'id dans l'url

const TeamPokemon = () => {
  const [teamPokemon, setTeamPokemon] = useState([]);
  const [teamInfo, setTeamInfo] = useState(null);
  const [error, setError] = useState(null);
  const { team_id } = useParams();
  console.log("team_id reçu dans useParams:", team_id);
  const token = localStorage.getItem("token");

  const fetchTeamPokemon = () => {
    axios
      .get(`http://localhost:5000/team/${team_id}/pokemons`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const data = res.data;
        if (Array.isArray(data.Pokemons)) {
          setTeamPokemon(data.Pokemons); // Tableau des Pokémons
          setTeamInfo({ name: data.name }); // Nom de l’équipe
        } else {
          console.error("La clé 'Pokemons' n'est pas un tableau !");
          setTeamPokemon([]);
        }
        setError(null);
      })
      .catch((err) => {
        console.error("Erreur API :", err);
        setError(
          "Veuillez vous connecter pour voir les Pokémons de l'équipe : " +
            (err.response?.data?.message || err.message)
        );
        setTeamPokemon([]); // Evite de planter
      });
  };
  useEffect(() => {
    fetchTeamPokemon(); // Exécution automatique au chargement
  }, [team_id]);

  const defaultImage = "https://via.placeholder.com/100?text=No+Image";
  const [selectedTeamPokeId, setSelectedTeamPokeId] = useState("");
  const [newTeamPokemon, setNewTeamPokemon] = useState({
    name: "",
    image_url: "",
    hp: "",
    atk: "",
    def: "",
    atk_spe: "",
    def_spe: "",
    speed: "",
  });

  const navigate = useNavigate();
  const handleAddTeamPokemon = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    axios
      .post(
        `http://localhost:5000/team/${team_id}/pokemons/${selectedTeamPokeId}`,
        newTeamPokemon,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      .then(() => {
        setNewTeamPokemon({
          name: "",
          image_url: "",
          hp: "",
          atk: "",
          def: "",
          atk_spe: "",
          def_spe: "",
          speed: "",
        });
        fetchTeamPokemon();
      })
      .catch((err) => console.error("Erreur ajout:", err));
  };

  const handleDeleteTeamPokemon = (pokemonId) => {
    const token = localStorage.getItem("token");
    axios
      .delete(`http://localhost:5000/team/${team_id}/pokemons/${pokemonId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        console.log("Suppression réussie");
        fetchTeamPokemon();
      })
      .catch((err) => {
        console.error("Erreur suppression:", err.response || err);
        alert(
          "Erreur suppression : " + (err.response?.data?.message || err.message)
        );
      });
  };

  return (
    <div className="container-cards">
      <h2>
        Liste des Pokémons de l'équipe {teamInfo?.name && ` ${teamInfo.name}`}{" "}
      </h2>

      <ul className="card">
        {teamPokemon.map((t) => (
          <li key={t.id}>
            <img
              src={t.image_url || defaultImage}
              alt={t.name}
              style={{ width: "30vh", height: "auto", objectFit: "contain" }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = defaultImage;
              }}
            />
            <h3>{t.name}</h3>
            <div className="pokemon-details">
              <div className="stat-line">
                <span className="stat-label">Health points</span> {t.hp}
              </div>
              <br />
              <div className="stat-line">
                <span className="stat-label">Attack</span> {t.atk}
              </div>
              <br />
              <div className="stat-line">
                <span className="stat-label">Defense</span> {t.def}
              </div>
              <br />
              <div className="stat-line">
                <span className="stat-label">Special attack</span> {t.atk_spe}
              </div>
              <br />
              <div className="stat-line">
                <span className="stat-label">Special defense</span> {t.def_spe}
              </div>
              <br />
              <div className="stat-line">
                <span className="stat-label">Speed</span> {t.speed}
              </div>
              <br />
            </div>
            {t.description} <br />
            {/* Bouton supprimer affiché seulement si on est connecté */}
            {token && (
              <button
                className="button-team-card"
                onClick={() => handleDeleteTeamPokemon(t.id)}
              >
                Supprimer
              </button>
            )}
          </li>
        ))}
      </ul>

      <button onClick={() => navigate(`/team`)}>Retour à la liste</button>

      {error && <div className="error">{error}</div>}

      {/* Formulaire d'ajout affiché seulement si on est connecté */}
      {token && (
        <form className="formadd" onSubmit={handleAddTeamPokemon}>
          <h2>Ajouter un Pokémon</h2>
          <input
            type="text"
            placeholder="Image URL"
            value={newTeamPokemon.image_url}
            onChange={(e) =>
              setNewTeamPokemon({
                ...newTeamPokemon,
                image_url: e.target.value,
              })
            }
            required
          />
          <input
            type="text"
            placeholder="Nom"
            value={newTeamPokemon.name}
            onChange={(e) =>
              setNewTeamPokemon({ ...newTeamPokemon, name: e.target.value })
            }
            required
          />
          <input
            type="number"
            placeholder="Health points"
            value={newTeamPokemon.hp}
            onChange={(e) =>
              setNewTeamPokemon({
                ...newTeamPokemon,
                hp: Number(e.target.value),
              })
            }
            required
          />
          <input
            type="number"
            placeholder="Attack"
            value={newTeamPokemon.atk}
            onChange={(e) =>
              setNewTeamPokemon({
                ...newTeamPokemon,
                atk: Number(e.target.value),
              })
            }
            required
          />
          <input
            type="number"
            placeholder="Defense"
            value={newTeamPokemon.def}
            onChange={(e) =>
              setNewTeamPokemon({
                ...newTeamPokemon,
                def: Number(e.target.value),
              })
            }
            required
          />
          <input
            type="number"
            placeholder="Special attack"
            value={newTeamPokemon.atk_spe}
            onChange={(e) =>
              setNewTeamPokemon({
                ...newTeamPokemon,
                atk_spe: Number(e.target.value),
              })
            }
            required
          />
          <input
            type="number"
            placeholder="Special defense"
            value={newTeamPokemon.def_spe}
            onChange={(e) =>
              setNewTeamPokemon({
                ...newTeamPokemon,
                def_spe: Number(e.target.value),
              })
            }
            required
          />
          <input
            type="number"
            placeholder="Speed"
            value={newTeamPokemon.speed}
            onChange={(e) =>
              setNewTeamPokemon({
                ...newTeamPokemon,
                speed: Number(e.target.value),
              })
            }
            required
          />
          <button type="submit">Ajouter</button>
        </form>
      )}
    </div>
  );
};

export default TeamPokemon;
