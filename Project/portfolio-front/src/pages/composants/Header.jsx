import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Header({ theme, setTheme }) {
  const navigate = useNavigate();

  function changeTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <header>
      <button className="HeaderButton" onClick={() => navigate("/")}>
        accueil
      </button>

      <button className="HeaderButton" onClick={() => navigate("/api")}>
        api
      </button>

      <button onClick={changeTheme}>Changer le thème </button>
    </header>
  );
}
