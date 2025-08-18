import { NavLink } from "react-router-dom";
import React from "react";

const Navigation = () => {
  return (
    <div className="navigation">
      <ul>
        <li>
          <NavLink
            to="/"
            className={(nav) => (nav.isActive ? "nav-active" : "")}
          >
            Accueil
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/pokemon"
            className={(nav) => (nav.isActive ? "nav-active" : "")}
          >
            Les Pokémons
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/type"
            className={(nav) => (nav.isActive ? "nav-active" : "")}
          >
            Les catégories
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/team"
            className={(nav) => (nav.isActive ? "nav-active" : "")}
          >
            Les équipes
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user/login"
            className={(nav) => (nav.isActive ? "nav-active" : "")}
          >
            Se connecter
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/user/register"
            className={(nav) => (nav.isActive ? "nav-active" : "")}
          >
            S'inscrire
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Navigation;
