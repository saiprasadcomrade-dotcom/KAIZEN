import { useState, useEffect } from 'react';
import Sidebar from './sidebar';
import './WhiteRoomDomainPage.css';

const RANK_IMAGES = {
  AWAKENED:
    'https://res.cloudinary.com/dha4ipznn/image/upload/v1778852945/ChatGPT_Image_May_14_2026_06_29_09_PM_wt1r4i.png',
  ASCENDANT:
    'https://res.cloudinary.com/dha4ipznn/image/upload/v1779028517/ChatGPT_Image_May_14_2026_06_29_16_PM_ena8w1.png',
  SHADOW:
    'https://res.cloudinary.com/dha4ipznn/image/upload/v1779028572/ChatGPT_Image_May_17_2026_11_42_58_AM_m4vxgi.png',
  'ELITE SHADOW':
    'https://res.cloudinary.com/dha4ipznn/image/upload/v1779028604/ChatGPT_Image_May_17_2026_11_45_53_AM_jfpgwt.png',
  'WHITE ROOM ELITE':
    'https://res.cloudinary.com/dha4ipznn/image/upload/v1779028653/ChatGPT_Image_May_17_2026_11_48_16_AM_pizyon.png',
};

const WhiteRoomDomainPage = ({
  domainTitle,
  domainSubtitle,
  tasksData,
  playerStatus,
  gainXP,
  domainId, // Unique ID for localStorage, e.g., 'focus-training'
}) => {
  const [completedTasks, setCompletedTasks] = useState(() => {
    const savedTasks = localStorage.getItem(`completedTasks_${domainId}`);
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      `completedTasks_${domainId}`,
      JSON.stringify(completedTasks)
    );
  }, [completedTasks, domainId]);

  const currentRank = playerStatus.rank;
  const currentTasks = tasksData[currentRank] || [];
  const rankImage = RANK_IMAGES[currentRank] || '';

  const completeTask = (taskId, xp) => {
    if (completedTasks.includes(taskId)) {
      return; // Prevent duplicate XP
    }

    // Temporary console log for debugging
    console.log(
      'WhiteRoomDomainPage.jsx - completeTask called, taskId:',
      taskId,
      'xp:',
      xp
    );
    setCompletedTasks((prev) => [...prev, taskId]);
    gainXP(xp);
  };
  return (
    <div className="wr-domain-page">
      <Sidebar />
      <main className="wr-domain-main">
        <header className="wr-domain-header">
          <div className="header-text">
            <h1 className="domain-title">{domainTitle}</h1>
            <p className="domain-subtitle">{domainSubtitle}</p>
          </div>
          <div className="player-stats-card">
            <img
              src={rankImage}
              alt={currentRank}
              className="stats-rank-image"
            />
            <div className="stats-info">
              <p className="stats-rank-label">CURRENT RANK</p>
              <h2 className="stats-rank-name">{currentRank}</h2>
              <div className="stats-level-xp">
                <span>LEVEL {playerStatus.level}</span>
                <span>{playerStatus.xp} XP</span>
              </div>
            </div>
          </div>
        </header>

        {/* TASK GRID SECTION */}

        <div className="task-grid">
          {currentTasks.map((task) => (
            <div
              key={task.id}
              className={`task-card ${
                completedTasks.includes(task.id) ? 'completed' : ''
              }`}
            >
              <div>
                <div className="task-header">
                  <span className="task-id">TASK #{task.id}</span>

                  <span className="task-xp">{task.xp} XP</span>
                </div>

                <p className="task-title">{task.title}</p>
              </div>

              <button
                className="task-button"
                disabled={completedTasks.includes(task.id)}
                onClick={() => completeTask(task.id, task.xp)}
              >
                {completedTasks.includes(task.id)
                  ? 'COMPLETED'
                  : 'COMPLETE TASK'}
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default WhiteRoomDomainPage;
