import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Pour la navigation vers une autre page
import { useParams } from "react-router-dom"; // Pour la détection de l'id dans l'url

const defaultImage = "https://via.placeholder.com/100?text=No+Image";

const Pokemon = () => {
  const [pokemons, setPokemons] = useState([]); // Une variable d'état React qui va me permettre de la changer => toSet
  const [newPokemon, setNewPokemon] = useState({
    name: "",
    image_url: "",
    hp: "",
    atk: "",
    def: "",
    atk_spe: "",
    def_spe: "",
    speed: "",
  });
  const [editPokemon, setEditPokemon] = useState(null); // Liste de tous les Pokémons
  const [token, setToken] = useState(localStorage.getItem("token")); // On récupère le token une seule fois au début
  const [showModal, setShowModal] = useState(false);

  const fetchPokemons = () => {
    axios
      .get("http://localhost:5000/pokemon")
      .then((res) => setPokemons(res.data))
      .catch((err) => console.error("Erreur API :", err));
  };
  useEffect(() => {
    fetchPokemons();
  }, []);

  const { id } = useParams(); // Récupère l'id de l'URL
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:5000/pokemon/${id}`)
        .then((res) => setSelectedPokemon(res.data))
        .catch((err) => console.error("Erreur API :", err));
    } else {
      fetchPokemons(); // Si pas d'id, on récupère tous les Pokémons
    }
  }, [id]);

  const handleAddPokemon = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    console.log("Token utilisé :", token);
    axios
      .post("http://localhost:5000/pokemon", newPokemon, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        setNewPokemon({
          name: "",
          image_url: "",
          hp: "",
          atk: "",
          def: "",
          atk_spe: "",
          def_spe: "",
          speed: "",
        });
        fetchPokemons();
      })
      .catch((err) => console.error("Erreur ajout:", err));
    alert("Vous devez vous authentifier pour ajouter un Pokémon !");
  };

  const handleDeletePokemon = (id) => {
    const token = localStorage.getItem("token");
    console.log("Demande suppression id:", id, "avec token:", token);
    axios
      .delete(`http://localhost:5000/pokemon/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        console.log("Suppression réussie");
        fetchPokemons();
      })
      .catch((err) => {
        console.error("Erreur suppression:", err.response || err);
        alert("Vous devez vous authentifier pour supprimer un Pokémon !");
      });
  };

  const openEditModal = (pokemon) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Vous devez vous authentifier pour modifier un Pokémon !");
      return;
    }
    setEditPokemon({ ...pokemon }); // Les spread operators {...} me permettent de recopier tout l'objet
    setShowModal(true);
  };

  const handleUpdatePokemon = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    // Crée une copie sans la clé id
    const { id, ...pokemonData } = editPokemon;

    axios
      .patch(`http://localhost:5000/pokemon/${id}`, pokemonData, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        setShowModal(false);
        setEditPokemon(null);
        fetchPokemons();
      })
      .catch((err) => {
        console.error(
          "Erreur modification : veuillez vous authentifier ! ",
          err.response?.data || err
        );
        alert(
          "Erreur modification : veuillez vous authentifier ! " +
            (err.response?.data?.message || err.message)
        );
      });
  };

  if (id && selectedPokemon) {
    return (
      <div className="container-cards">
        <h2>Détails de {selectedPokemon.name}</h2>
        <img
          src={selectedPokemon.image_url || defaultImage}
          alt={selectedPokemon.name}
          style={{ width: "30vh", objectFit: "contain" }}
        />
        <div className="pokemon-details">
          <div className="stat-line">
            <span className="stat-label">Health points</span>{" "}
            {selectedPokemon.hp}
          </div>
          <br />
          <div className="stat-line">
            <span className="stat-label">Attack</span> {selectedPokemon.atk}
          </div>
          <br />
          <div className="stat-line">
            <span className="stat-label">Defense</span> {selectedPokemon.def}
          </div>
          <br />
          <div className="stat-line">
            <span className="stat-label">Special attack</span>{" "}
            {selectedPokemon.atk_spe}
          </div>
          <br />
          <div className="stat-line">
            <span className="stat-label">Special defense</span>{" "}
            {selectedPokemon.def_spe}
          </div>
          <br />
          <div className="stat-line">
            <span className="stat-label">Speed</span> {selectedPokemon.speed}
          </div>
          <br />
        </div>
        <button onClick={() => navigate("/pokemon")}>Retour à la liste</button>
      </div>
    );
  }

  return (
    <div className="container-cards">
      <h2>Liste des Pokémons</h2>
      {/* Affiche les Pokémons */}
      <ul className="card">
        {pokemons.map((p) => (
          <li
            key={p.id}
            onClick={() => navigate(`/pokemon/${p.id}`)}
            style={{ cursor: "pointer" }}
          >
            <img
              src={p.image_url || defaultImage}
              alt={p.name}
              style={{ width: "30vh", height: "auto", objectFit: "contain" }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = defaultImage;
              }}
            />
            <h3>{p.name}</h3>
            <div className="pokemon-details">
              <div className="stat-line">
                <span className="stat-label">Health points</span> {p.hp}
              </div>
              <br />
              <div className="stat-line">
                <span className="stat-label">Attack</span> {p.atk}
              </div>
              <br />
              <div className="stat-line">
                <span className="stat-label">Defense</span> {p.def}
              </div>
              <br />
              <div className="stat-line">
                <span className="stat-label">Special attack</span> {p.atk_spe}
              </div>
              <br />
              <div className="stat-line">
                <span className="stat-label">Special defense</span> {p.def_spe}
              </div>
              <br />
              <div className="stat-line">
                <span className="stat-label">Speed</span> {p.speed}
              </div>
              <br />
            </div>

            {token && (
              <button onClick={() => openEditModal(p)} className="button-card">
                Modifier
              </button>
            )}

            {token && (
              <button
                onClick={() => handleDeletePokemon(p.id)}
                className="button-card"
              >
                Supprimer
              </button>
            )}
          </li>
        ))}
      </ul>

      {/* Formulaire d'ajout */}
      <form className="formadd" onSubmit={handleAddPokemon}>
        <h2>Ajouter un Pokémon</h2>
        <input
          type="text"
          placeholder="Image URL"
          value={newPokemon.image_url}
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, image_url: e.target.value })
          }
          required
        />
        <input
          type="text"
          placeholder="Nom"
          value={newPokemon.name}
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, name: e.target.value })
          }
          required
        />
        <input
          type="number"
          placeholder="Health points"
          value={newPokemon.hp}
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, hp: Number(e.target.value) })
          }
          required
        />
        <input
          type="number"
          placeholder="Attack"
          value={newPokemon.atk}
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, atk: Number(e.target.value) })
          }
          required
        />
        <input
          type="number"
          placeholder="Defense"
          value={newPokemon.def}
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, def: Number(e.target.value) })
          }
          required
        />
        <input
          type="number"
          placeholder="Special attack"
          value={newPokemon.atk_spe}
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, atk_spe: Number(e.target.value) })
          }
          required
        />
        <input
          type="number"
          placeholder="Special defense"
          value={newPokemon.def_spe}
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, def_spe: Number(e.target.value) })
          }
          required
        />
        <input
          type="number"
          placeholder="Speed"
          value={newPokemon.speed}
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, speed: Number(e.target.value) })
          }
          required
        />
        <button type="submit">Ajouter</button>
      </form>

      {/* Modale de modification */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h3>Modifier le Pokémon</h3>
            <form onSubmit={handleUpdatePokemon}>
              <input
                type="text"
                placeholder="Nom"
                value={editPokemon.name}
                onChange={(e) =>
                  setEditPokemon({ ...editPokemon, name: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Image URL"
                value={editPokemon.image_url || ""}
                onChange={(e) =>
                  setEditPokemon({ ...editPokemon, image_url: e.target.value })
                }
                required
              />
              <input
                type="number"
                placeholder="Health points"
                value={editPokemon.hp ?? ""}
                onChange={(e) =>
                  setEditPokemon({ ...editPokemon, hp: Number(e.target.value) })
                }
                required
              />
              <input
                type="number"
                placeholder="Attack"
                value={editPokemon.atk ?? ""}
                onChange={(e) =>
                  setEditPokemon({
                    ...editPokemon,
                    atk: Number(e.target.value),
                  })
                }
                required
              />
              <input
                type="number"
                placeholder="Defense"
                value={editPokemon.def ?? ""}
                onChange={(e) =>
                  setEditPokemon({
                    ...editPokemon,
                    def: Number(e.target.value),
                  })
                }
                required
              />
              <input
                type="number"
                placeholder="Special attack"
                value={editPokemon.atk_spe ?? ""}
                onChange={(e) =>
                  setEditPokemon({
                    ...editPokemon,
                    atk_spe: Number(e.target.value),
                  })
                }
                required
              />
              <input
                type="number"
                placeholder="Special defense"
                value={editPokemon.def_spe ?? ""}
                onChange={(e) =>
                  setEditPokemon({
                    ...editPokemon,
                    def_spe: Number(e.target.value),
                  })
                }
                required
              />
              <input
                type="number"
                placeholder="Speed"
                value={editPokemon.speed ?? ""}
                onChange={(e) =>
                  setEditPokemon({
                    ...editPokemon,
                    speed: Number(e.target.value),
                  })
                }
                required
              />
              <button type="submit">Enregistrer</button>
              <button type="button" onClick={() => setShowModal(false)}>
                Annuler
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Pokemon;
