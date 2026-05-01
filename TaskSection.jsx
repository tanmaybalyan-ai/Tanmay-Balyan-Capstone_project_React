import { useState } from "react";
import { useGame } from "../context/GameContext";
import { motion } from "framer-motion";

function TaskSection() {
  const { tasks, addTask, completeTask } = useGame();
  const [input, setInput] = useState("");

  return (
    <motion.div
      className="task-section"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2>📝 Tasks</h2>

      <div className="task-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a new task..."
        />
        <button
          onClick={() => {
            addTask(input);
            setInput("");
          }}
        >
          Add
        </button>
      </div>

      <ul className="task-list">
        {tasks.length === 0 && <p>No tasks yet</p>}

        {tasks.map((t) => (
          <li key={t.id} className={t.completed ? "done" : ""}>
            <span>{t.text}</span>

            {!t.completed && (
              <button onClick={() => completeTask(t.id)}>
                ✔ Complete
              </button>
            )}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default TaskSection;