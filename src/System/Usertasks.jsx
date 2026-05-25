const Usertasks = (props) => {
  const { eachTask, onCompleteTask } = props;

  const { task, domain, xp, completed, id } = eachTask;

  return (
    <li className={`task-card ${completed ? 'task-card-done' : ''}`}>
      <div>
        <div className="task-info">
          <h3 className="task-name">{task}</h3>
          <div className="task-badges">
            <span className="badge badge-domain">{domain}</span>
          </div>
        </div>
        <span className="badge badge-xp">{xp} XP</span>
      </div>

      <button
        className={`task-check-btn ${completed ? 'task-check-done' : ''}`}
        onClick={() => onCompleteTask(id, xp)}
      >
        ✓
      </button>
    </li>
  );
};

export default Usertasks;
