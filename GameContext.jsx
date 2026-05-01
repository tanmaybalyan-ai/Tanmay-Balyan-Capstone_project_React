import { createContext, useContext, useState, useEffect } from "react";

const GameContext = createContext();
export const useGame = () => useContext(GameContext);

export const GameProvider = ({ children }) => {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );
  const [xp, setXp] = useState(
    JSON.parse(localStorage.getItem("xp")) || 0
  );
  const [streak, setStreak] = useState(
    JSON.parse(localStorage.getItem("streak")) || 0
  );
  const [lastDate, setLastDate] = useState(
    localStorage.getItem("lastDate") || null
  );
  const [dark, setDark] = useState(true);

  // Autosave
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    localStorage.setItem("xp", xp);
    localStorage.setItem("streak", streak);
    localStorage.setItem("lastDate", lastDate);
  }, [tasks, xp, streak, lastDate]);

  const addTask = (text) => {
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), text, completed: false }]);
  };

  const completeTask = (id) => {
    const updated = tasks.map((t) => {
      if (t.id === id && !t.completed) {
        setXp((prev) => prev + 20);

        const today = new Date().toDateString();
        if (!lastDate) {
          setStreak(1);
        } else {
          const diff =
            (new Date(today) - new Date(lastDate)) /
            (1000 * 60 * 60 * 24);
          if (diff === 1) setStreak((s) => s + 1);
          else if (diff > 1) setStreak(1);
        }
        setLastDate(today);

        return { ...t, completed: true };
      }
      return t;
    });

    setTasks(updated);
  };

  const badges = [];
  const completed = tasks.filter((t) => t.completed).length;
  if (completed >= 1) badges.push("🎉 First Task");
  if (completed >= 5) badges.push("🔥 5 Tasks");
  if (completed >= 10) badges.push("🏆 Master");

  return (
    <GameContext.Provider
      value={{
        tasks,
        addTask,
        completeTask,
        xp,
        level: Math.floor(xp / 100) + 1,
        progress: xp % 100,
        streak,
        badges,
        dark,
        setDark,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};