import { Link } from "react-router-dom";
import { useGame } from "../context/GameContext";

function Navbar() {
  const { dark, setDark } = useGame();

  return (
    <div className="navbar">
      <h2>🎮 GameTask</h2>

      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/tasks">Tasks</Link>
        <Link to="/badges">Badges</Link>
      </div>

      <button onClick={() => setDark(!dark)}>
        {dark ? "🌙" : "☀️"}
      </button>
    </div>
  );
}

export default Navbar;