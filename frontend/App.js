import React, { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/tasks")
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  return (
    <div>
      <h2>SmartStudy Planner</h2>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.title} – {task.deadline}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
