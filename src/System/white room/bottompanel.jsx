// BottomPanels.jsx
import './bottompanel.css';

const BottomPanels = () => {
  return (
    <section className="bottom-panels-wrapper">
      {/* LEFT PANEL */}
      <div className="bottom-panel left-panel">
        <h2>DAILY PERFORMANCE LOG</h2>

        <div className="log-item">
          <span>Shadow Protocol Completed</span>
          <span className="positive">+450 XP</span>
        </div>

        <div className="log-item">
          <span>Focus Chamber Session</span>
          <span className="positive">+280 XP</span>
        </div>

        <div className="log-item">
          <span>Morning Discipline Chain</span>
          <span className="positive">+180 XP</span>
        </div>

        <div className="log-item">
          <span>Cognitive Trial Failed</span>
          <span className="negative">-25 Discipline</span>
        </div>

        <div className="log-item">
          <span>Weekly Elite Reward</span>
          <span className="positive">+Rank Boost</span>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="bottom-panel right-panel">
        <h2>WHITE ROOM DIRECTIVES</h2>

        <div className="directive-card">
          <h3>Primary Directive</h3>
          <p>
            Complete 5 elite missions this week to maintain White Room
            progression.
          </p>
        </div>

        <div className="directive-card">
          <h3>Failure Warning</h3>
          <p>
            Missing 3 consecutive daily objectives will reduce discipline score.
          </p>
        </div>

        <div className="directive-card">
          <h3>Elite Unlock</h3>
          <p>Reach Level 30 to unlock Sovereign Protocols.</p>
        </div>
      </div>
    </section>
  );
};

export default BottomPanels;
