import { useNavigate, useLocation } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header>
      <button className="HeaderButton" onClick={() => navigate("/")}>
        accueil
      </button>

      <button className="HeaderButton" onClick={() => navigate("/api")}>
        api
      </button>
    </header>
  );
}
