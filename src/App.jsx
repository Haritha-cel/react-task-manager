
import { useEffect, useState } from "react";

import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("tasks") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(task) {
    setTasks((prev) => [task, ...prev]);
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );
  }

  function editTask(task) {
    const newTitle = window.prompt(
      "Edit task title:",
      task.title
    );

    if (newTitle === null || !newTitle.trim()) return;

    setTasks((prev) =>
      prev.map((item) =>
        item.id === task.id
          ? { ...item, title: newTitle.trim() }
          : item
      )
    );
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "All" ||
      (filter === "Active" && !task.completed) ||
      (filter === "Completed" && task.completed);

    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <main className="container">
      <Header
        totalTasks={tasks.length}
        completedTasks={completedTasks}
      />

      <section className="content">
        <h2>My Tasks</h2>

        <TaskForm onAddTask={addTask} />

        <div className="toolbar">
          <input
            type="search"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="All">All Tasks</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      </section>

      <footer>
        <p>Built with React.js and JavaScript</p>
      </footer>
    </main>
  );
}

export default App;
