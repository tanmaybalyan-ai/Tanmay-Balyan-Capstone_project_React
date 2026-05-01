import { useGame } from "../context/GameContext";
import { motion } from "framer-motion";

function Stats() {
  const { xp, level, progress, streak } = useGame();

  return (
    <motion.div
      className="stats"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2>📊 Stats</h2>

      <div className="cards">
        <div className="card">🎯 Level: {level}</div>
        <div className="card">⚡ XP: {xp}</div>
        <div className="card">🔥 Streak: {streak}</div>
      </div>

      <div className="progress">
        <div
          className="progress-bar"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
    </motion.div>
  );
}

export default Stats;