import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // j'empêche le rechargement de la page par défaut lors de la soumission du form
    try {
      const res = await axios.post("http://localhost:5000/user/login", form);
      setMessage("Connexion réussie !");
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (err) {
      setMessage(err.response?.data?.error || "Erreur de connexion.");
      console.error(err);
    }
  };

  return (
    <div className="container-form">
      <h2>Connexion</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          className="email"
          placeholder="Entrez votre email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="password"
          name="password"
          className="password"
          placeholder="Entrez votre mot de passe"
          value={form.password}
          onChange={handleChange}
          required
        />
        <br />

        <button type="submit" className="submit">
          Se connecter
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default Login;
