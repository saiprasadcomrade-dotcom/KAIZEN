import Usertasks from './Usertasks';
import './system.css';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import { v4 as uuidv4 } from 'uuid';
import TaskGenerator from './kaizentaskgenerator';
import WhiteRoom from './white room/whiteroom';

const System = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    Cookies.remove('jwt_token');
    navigate('/register');
  };

  const domainList = [
    { optionId: 'DICIPLINE', displayText: 'Discipline' },
    { optionId: 'FOCUS', displayText: 'Focus' },
    { optionId: 'HEALTH', displayText: 'Health' },
    { optionId: 'STUDY', displayText: 'Study' },
    { optionId: 'KNOWLEDGE', displayText: 'Knowledge' },
  ];

  const skillTreeList = [
    { skillId: 'FOCUS', displayText: 'Focus', width: 1, color: 'blue' },
    {
      skillId: 'DICIPLINE',
      displayText: 'Discipline',
      width: 1,
      color: 'purple',
    },
    { skillId: 'HEALTH', displayText: 'Health', width: 1, color: 'green' },
    { skillId: 'STUDY', displayText: 'Study', width: 1, color: 'blue' },
    { skillId: 'KNOWLEDGE', displayText: 'Knowledge', width: 1, color: 'gold' },
  ];

  const [domain, setDomain] = useState(domainList[0].optionId);
  const [showForm, setShowForm] = useState(false);
  const [userTasksList, setUserTasksList] = useState(() => {
    const savedTasks = localStorage.getItem('userTasksList');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [newTask, setNewTask] = useState('');
  const [userEnteredTaskXp, setUserEnteredTaskXp] = useState('XP:25');
  const [errorMsgForEmptyTask, setErrorMsgForEmptyTask] = useState(false);
  const [skillTree, setSkillTree] = useState(() => {
    const savedSkillTree = localStorage.getItem('skillTree');
    return savedSkillTree ? JSON.parse(savedSkillTree) : skillTreeList;
  });

  const [level, setLevel] = useState(() => {
    const savedLevel = localStorage.getItem('level');
    return savedLevel ? JSON.parse(savedLevel) : 1;
  });
  const [xp, setXp] = useState(() => {
    const savedXp = localStorage.getItem('xp');
    return savedXp ? JSON.parse(savedXp) : 0;
  });
  const [missionsCompleted, setMissionsCompleted] = useState(() => {
    const savedMissions = localStorage.getItem('missionsCompleted');
    return savedMissions ? JSON.parse(savedMissions) : 0;
  });

  useEffect(() => {
    localStorage.setItem('userTasksList', JSON.stringify(userTasksList));
  }, [userTasksList]);

  useEffect(() => {
    localStorage.setItem('level', JSON.stringify(level));
  }, [level]);

  useEffect(() => {
    localStorage.setItem('xp', JSON.stringify(xp));
  }, [xp]);

  useEffect(() => {
    localStorage.setItem(
      'missionsCompleted',
      JSON.stringify(missionsCompleted)
    );
  }, [missionsCompleted]);
  useEffect(() => {
    localStorage.setItem('skillTree', JSON.stringify(skillTree));
  }, [skillTree]);

  const formSubmitted = (e) => {
    e.preventDefault();
    if (newTask.trim() === '') {
      setErrorMsgForEmptyTask(true);
      return;
    }
    setErrorMsgForEmptyTask(false);
    const newUserEnteredTask = {
      id: uuidv4(),
      task: newTask,
      domain: domain,
      xp: userEnteredTaskXp,
      completed: false,
    };
    setUserTasksList([...userTasksList, newUserEnteredTask]);
    setNewTask('');
    setShowForm(false);
  };

  const widthPercentagesIncreament = (domain, xp) => {
    const xpValue = parseInt(xp.split(':')[1]);
    const updatedSkillTreeList = skillTree.map((skill) => {
      if (skill.skillId === domain) {
        const newWidth = skill.width + xpValue * 0.2;
        return {
          ...skill,
          width: newWidth > 100 ? 100 : newWidth,
        };
      }
      return skill;
    });
    setSkillTree(updatedSkillTreeList);
  };

  const handleCompleteTask = (taskId, taskXp) => {
    const taskToComplete = userTasksList.find((t) => t.id === taskId);

    if (!taskToComplete || taskToComplete.completed) {
      return;
    }

    const updatedTasks = userTasksList.map((task) => {
      if (task.id === taskId) {
        return {
          ...task,
          completed: true,
        };
      }
      return task;
    });
    setUserTasksList(updatedTasks);

    const xpValue = parseInt(taskXp.split(':')[1]);

    setXp((prevXp) => {
      const updatedXp = prevXp + xpValue;
      const newLevel = Math.floor(updatedXp / 100) + 1;
      setLevel(newLevel);
      return updatedXp;
    });

    setMissionsCompleted((prev) => prev + 1);
    widthPercentagesIncreament(taskToComplete.domain, taskXp);
  };

  const progress = xp % 100;

  return (
    <div className="real-system">
      <div className="kaizen-dashboard">
        <div className="kaizen-nav">
          <button className="nav-btn">←</button>
          <div className="nav-icons">
            <img
              src="https://image2url.com/r2/default/images/1771509030020-b1a13e5a-574c-4bf2-bccc-5b8b4e2539e0.png"
              alt="User"
            />
            <img
              src="https://image2url.com/r2/default/images/1771519042950-f0ef56a6-fd3a-4343-8b74-41deb1e43a33.png"
              alt="Stats"
            />
          </div>
        </div>

        <header className="kaizen-header">
          <h1 className="kaizen-title">KAIZEN</h1>
          <p className="kaizen-subtitle">ARISE • GROW • CONQUER</p>
        </header>

        <main className="kaizen-main-container">
          <section className="kaizen-grid-top">
            <div className="kaizen-card flex-col">
              <h2 className="card-title">SYSTEM STATUS</h2>
              <div className="status-stats">
                <div className="stat-item">
                  <span className="stat-label">LEVEL</span>
                  <span className="stat-value">{level}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">MISSIONS</span>
                  <span className="stat-value">{missionsCompleted}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">XP</span>
                  <span className="stat-value text-neon">{xp}</span>
                </div>
              </div>
              <div className="status-progress-bar">
                <div
                  className="status-progress-fill"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* DUNGEON MODE */}
            <div className="kaizen-card flex-col center-content dungeon-card">
              <h2
                className="card-title text-center"
                style={{ borderBottom: 'none' }}
              >
                DUNGEON MODE
              </h2>
              <p className="card-desc text-center">
                Enter the dungeon and eliminate distractions.
              </p>

              <div className="dungeon-times">
                <button className="time-btn">25 MIN</button>
                <button className="time-btn">50 MIN</button>
                <button className="time-btn">90 MIN</button>
              </div>

              <button className="btn-primary mt-auto">ENTER DUNGEON</button>
              <button className="btn-outline-danger mt-sm">EXIT DUNGEON</button>
            </div>

            <div className="kaizen-card flex-col">
              <h2 className="card-title">SKILL TREE</h2>
              <div className="skill-tree-list">
                {skillTree.map((skill) => (
                  <div key={skill.skillId} className="skill-item">
                    <div className="skill-label">{skill.displayText}</div>
                    <div className="skill-progress-bar">
                      <div
                        className={`skill-progress-fill ${skill.color}`}
                        style={{ width: `${skill.width}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="kaizen-grid-middle">
            <div className="kaizen-card flex-col">
              <div className="card-header-flex">
                <h2 className="card-title m-0">DAILY QUESTS</h2>
                {!showForm ? (
                  <button
                    className="icon-btn"
                    onClick={() => setShowForm(true)}
                  >
                    +
                  </button>
                ) : (
                  <button
                    className="icon-btn"
                    onClick={() => setShowForm(false)}
                  >
                    −
                  </button>
                )}
              </div>

              <div className="quests-container scrollable-area">
                {showForm && (
                  <form className="quest-form" onSubmit={formSubmitted}>
                    <input
                      type="text"
                      placeholder="ENTER YOUR MISSION"
                      className="kaizen-input"
                      value={newTask}
                      onChange={(e) => setNewTask(e.target.value)}
                    />
                    <div className="quest-selectors">
                      <select
                        className="kaizen-select"
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                      >
                        {domainList.map((item) => (
                          <option key={item.optionId} value={item.optionId}>
                            {item.displayText}
                          </option>
                        ))}
                      </select>
                      <select
                        className="kaizen-select"
                        value={userEnteredTaskXp}
                        onChange={(e) => setUserEnteredTaskXp(e.target.value)}
                      >
                        <option value="XP:25">XP:25</option>
                        <option value="XP:50">XP:50</option>
                        <option value="XP:100">XP:100</option>
                      </select>
                    </div>
                    <button className="btn-success" type="submit">
                      ADD QUEST
                    </button>
                    {errorMsgForEmptyTask && (
                      <p className="text-red-500 mt-2 text-sm">
                        Please enter a task.
                      </p>
                    )}
                  </form>
                )}

                {!showForm && (
                  <ul className="quest-list">
                    {userTasksList.map((eachTask) => (
                      <Usertasks
                        key={eachTask.id}
                        eachTask={eachTask}
                        onCompleteTask={handleCompleteTask}
                      />
                    ))}
                    {userTasksList.length === 0 && (
                      <p className="empty-state">
                        No active quests. Add a mission to begin.
                      </p>
                    )}
                  </ul>
                )}
              </div>
            </div>

            {/* WEEKLY BOSS */}
            <div className="kaizen-card flex-col boss-card p-0 overflow-hidden">
              <div className="boss-image-wrapper">
                <img
                  src="https://image2url.com/r2/default/images/1771237601152-a73d7566-ce2e-4ac4-9e4d-b0b3d90fa9a4.png"
                  alt="Weekly Boss"
                />
                <div className="boss-overlay">
                  <h3 className="boss-name">WEEKLY BOSS</h3>
                </div>
              </div>
              <div className="boss-health-section">
                <div className="boss-health-bar">
                  <div
                    className="boss-health-fill"
                    style={{ width: '100%' }}
                  ></div>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM ROW: Task Generator & Daily Log */}
          <section className="kaizen-grid-bottom">
            <div className="generator-wrapper">
              <TaskGenerator />
            </div>

            <div className="kaizen-card flex-col">
              <h2 className="card-title">DAILY LOG</h2>
              <div className="log-input-group">
                <input
                  type="text"
                  placeholder="Write your thoughts..."
                  className="kaizen-input flex-1"
                />
                <button className="btn-outline">ADD</button>
              </div>
              <div className="log-list scrollable-area mt-4">
                <p className="empty-state">No logs recorded today.</p>
              </div>
            </div>
          </section>

          {/* Bottom Elements - White Room Access Gate */}
          <div className="white-room-gate">
            {level >= 20 ? (
              <WhiteRoom />
            ) : (
              <div className="white-room-locked">
                <div className="lock-icon">🔒</div>
                <h3 className="lock-title">WHITE ROOM</h3>
                <p className="lock-message">
                  Reach Level 20 to unlock White Room
                </p>
                <div className="lock-level-display">
                  <span className="lock-level-label">CURRENT LEVEL</span>
                  <span className="lock-level-value">{level} / 20</span>
                </div>
                <div className="lock-progress-bar">
                  <div
                    className="lock-progress-fill"
                    style={{ width: `${(level / 20) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>

          <div className="kaizen-inventory">
            <div className="inv-slot">⚔</div>
            <div className="inv-slot">🧪</div>
            <div className="inv-slot">🛡</div>
            <div className="inv-slot">💎</div>
            <div className="inv-slot">📜</div>
          </div>

          {/* LOGOUT BUTTON */}
          <div className="flex justify-center mt-8 mb-4">
            <button
              onClick={handleLogout}
              className="px-6 py-2 bg-transparent border border-red-500/50 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-all duration-300 text-sm font-semibold tracking-wider uppercase shadow-[0_0_15px_rgba(239,68,68,0.1)] hover:shadow-[0_0_20px_rgba(239,68,68,0.4)]"
            >
              Logout Protocol
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default System;
