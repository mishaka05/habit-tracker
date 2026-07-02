import { useState } from "react";

function HabitForm({ addHabit }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (text.trim() === "") return;

    addHabit(text);

    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Habit"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button>Add Habit</button>
    </form>
  );
}

export default HabitForm;