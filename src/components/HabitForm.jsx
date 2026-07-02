import { useState } from "react";

function HabitForm({ addHabit }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Health");
  const [frequency, setFrequency] = useState("Daily");

  function handleSubmit(e) {
    e.preventDefault();

    if (text.trim() === "") return;

    addHabit({
      name: text,
      category,
      frequency,
    });

    setText("");
    setCategory("Health");
    setFrequency("Daily");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Habit"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Health</option>
        <option>Study</option>
        <option>Fitness</option>
        <option>Work</option>
        <option>Personal</option>
      </select>

      <select
        value={frequency}
        onChange={(e) => setFrequency(e.target.value)}
      >
        <option>Daily</option>
        <option>Weekly</option>
        <option>Monthly</option>
      </select>

      <button>Add Habit</button>
    </form>
  );
}

export default HabitForm;