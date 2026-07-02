function HabitList({ habits }) {
  return (
    <div>
      <h3>Your Habits</h3>

      {habits.length === 0 ? (
        <p>No habits yet.</p>
      ) : (
        <ul>
          {habits.map((habit, index) => (
            <li key={index}>
  <strong>{habit.name}</strong> - {habit.category} ({habit.frequency})
</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default HabitList;