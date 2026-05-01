import { useGame } from "../context/GameContext";
import { motion } from "framer-motion";

function BadgeSection() {
  const { badges } = useGame();

  return (
    <motion.div
      className="badge-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2>🏆 Badges</h2>

      {badges.length === 0 ? (
        <p>No badges unlocked yet</p>
      ) : (
        <div className="badge-list">
          {badges.map((b, i) => (
            <div key={i} className="badge">
              {b}
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default BadgeSection;