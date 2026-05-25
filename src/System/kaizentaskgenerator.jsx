import { useState,useEffect } from 'react';
import './kaizentaskgenerator.css';
import BeatLoader from "react-spinners/BeatLoader";
const TaskGenerator = () => {
  const [task, setTask] = useState('');
  const [description, setDescription] = useState('');
  const [generatedTask, setGeneratedTask] = useState(()=> {
    const savedGeneratedTasks = localStorage.getItem('generatedTasks');
    return savedGeneratedTasks ? JSON.parse(savedGeneratedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem('generatedTasks', JSON.stringify(generatedTask));
  }, [generatedTask]);

  const [isLoading, setIsLoading] = useState(false);

  const generateClicked = async () => {
    setIsLoading(true);
    const url = 'https://workflow.ccbp.in/webhook-test/kaizen-task-generator';
    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task, description }),
    };

    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        console.error('HTTP error:', response.status);
        setIsLoading(false);
        return;
      }

      const fetchedData = await response.json();

      const raw = fetchedData.output;
      const parsedData = typeof raw === 'string' ? JSON.parse(raw) : raw;

      const formattedData = parsedData.task_generated.map((item) => ({
        taskId: item.taskId,
        task: item.task,
        isCompleted: false,
      }));

      setGeneratedTask(formattedData);
    } catch {
      console.log('error');
    }
    setIsLoading(false);
  };

  const toggleTaskCompletion = (taskId) => {
    const updatedList = generatedTask.map((item) => {
      if (item.taskId === taskId) {
        return { ...item, isCompleted: !item.isCompleted };
      }
      return item;
    });
    setGeneratedTask(updatedList);
  };

  return (
    <div className="kaizen-card flex-col w-full h-full">
      <h2 className="card-title">KAIZEN TASK GENERATOR</h2>

      <div className="gen-inputs">
        <input
          type="text"
          placeholder="Task or goal you want to achieve"
          className="kaizen-input"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description — tell us more about your domain"
          className="kaizen-input"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button
          className="btn-outline gen-btn"
          onClick={generateClicked}
          disabled={isLoading}
        >
          {isLoading ? <BeatLoader size={10} color="#000" /> : 'GENERATE TASK'}
        </button>
      </div>

      {generatedTask.length > 0 && (
        <ul className="gen-task-list">
          {generatedTask.map((item) => (
            <li key={item.taskId} className={`gen-task-card ${item.isCompleted ? 'gen-task-done' : ''}`}>
              <div className="gen-task-left">
                <span className="gen-task-id">#{item.taskId}</span>
                <p className="gen-task-text">{item.task}</p>
              </div>
              <button
                className={`gen-check-btn ${item.isCompleted ? 'gen-check-done' : ''}`}
                onClick={() => toggleTaskCompletion(item.taskId)}
              >
                ✓
              </button>
            </li>
          ))}
        </ul>
      )}

      {generatedTask.length === 0 && !isLoading && (
        <p className="empty-state">Enter a goal above and generate your mission plan.</p>
      )}
    </div>
  );
};

export default TaskGenerator;
