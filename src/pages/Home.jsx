import {useState, useEffect } from "react";

import HabitForm from "../components/HabitForm";
import HabitList from "../components/HabitList";

function Home() {
  const [habits, setHabits] = useState(() => {
  const saved = localStorage.getItem("habits");

  return saved ? JSON.parse(saved) : [];
});
useEffect(() => {
  localStorage.setItem(
    "habits",
    JSON.stringify(habits)
  );
}, [habits]);
  function addHabit(habit) {
    setHabits([...habits, habit]);
  }

  return (
    <div>
      <h1>Daily Habit Tracker</h1>

      <HabitForm addHabit={addHabit} />

      <HabitList habits={habits} />
    </div>
  );
}

export default Home;