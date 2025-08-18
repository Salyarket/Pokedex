import axios from "axios";
import { useState } from "react";

const Register = () => {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/user/register", form);
      setMessage("Inscription réussie !");
      console.log(res.data);
    } catch (err) {
      setMessage("Erreur lors de l'inscription.");
      console.error(err);
    }
  };

  return (
    <div className="container-form">
      <h2>Inscription</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          className="username"
          placeholder="Entrez un nom d'utilisateur"
          value={form.username}
          onChange={handleChange}
          required
        />
        <br />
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
          placeholder="Entrez un mot de passe"
          value={form.password}
          onChange={handleChange}
          required
        />
        <br />
        <button type="submit" className="submit">
          S'inscrire
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default Register;
