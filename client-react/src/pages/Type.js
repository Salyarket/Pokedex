import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Pour la navigation vers une autre page
import { useParams } from "react-router-dom"; // Pour la détection de l'id dans l'url

const defaultImage = "https://via.placeholder.com/100?text=No+Image"; // Je mets une image par défaut

const Type = () => {
  const [types, setTypes] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/type")
      .then((res) => setTypes(res.data))
      .catch((err) => console.error("Erreur API :", err));
  }, []);

  const { id } = useParams(); // Récupère l'id de l'URL
  const [selectedType, setSelectedType] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:5000/type/${id}`)
        .then((res) => {
          setSelectedType(res.data);
          console.log(res.data); // <-- pour voir la structure
        })
        .catch((err) => console.error("Erreur API :", err));
    }
  }, [id]);

  if (id && selectedType) {
    return (
      <div className="container-cards">
        <h2>Pokémons de type {selectedType.name}</h2>
        <ul className="card">
          {selectedType.Pokemons &&
            selectedType.Pokemons.map((p) => (
              <li key={p.id}>
                <img
                  src={p.image_url || defaultImage}
                  style={{ width: "30vh", objectFit: "contain" }}
                />
                <span
                  style={{
                    fontWeight: "bold",
                    textTransform: "uppercase",
                    marginBottom: "2rem",
                  }}
                >
                  {p.name}
                </span>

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
                    <span className="stat-label">Special attack</span>{" "}
                    {p.atk_spe}
                  </div>
                  <br />
                  <div className="stat-line">
                    <span className="stat-label">Special defense</span>{" "}
                    {p.def_spe}
                  </div>
                  <br />
                  <div className="stat-line">
                    <span className="stat-label">Speed</span> {p.speed}
                  </div>
                  <br />
                </div>
              </li>
            ))}
        </ul>

        <button onClick={() => navigate(`/type`)}>Retour à la liste</button>
      </div>
    );
  }
  return (
    <div className="container-cards">
      <h2>Types et couleurs des Pokémons</h2>
      <ul className="type-card">
        {types.map((t) => (
          <li
            key={t.id}
            onClick={() => navigate(`/type/${t.id}`)}
            style={{
              cursor: "pointer",
              background: `#${t.color}`,
            }}
          >
            <span
              style={{
                fontWeight: "bold",
                textTransform: "uppercase",
                color: "#ffffff",
              }}
            >
              {t.name}
            </span>
            <br />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Type;
