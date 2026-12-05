
function Header({ totalTasks, completedTasks }) {
  return (
    <header className="header">
      <div>
        <h1>Task Manager</h1>
        <p>Organize your work. Achieve your goals.</p>
      </div>

      <div className="task-summary">
        <span>{totalTasks} Total</span>
        <span>{completedTasks} Completed</span>
      </div>
    </header>
  );
}

export default Header;
