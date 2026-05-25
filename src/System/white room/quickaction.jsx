// QuickActions.jsx
import './quickaction.css';

const QuickActions = () => {
  return (
    <section className="quick-actions-wrapper">
      <h2 className="quick-actions-title">QUICK ACTIONS</h2>

      <div className="quick-actions-grid">
        <div className="quick-action-card">
          <div className="quick-icon">⚡</div>
          <h3>ENTER FOCUS CHAMBER</h3>
          <p>Activate deep work mode for maximum productivity.</p>
          <button>START SESSION</button>
        </div>

        <div className="quick-action-card">
          <div className="quick-icon">🧠</div>
          <h3>COGNITIVE TRIAL</h3>
          <p>Challenge memory, logic, and discipline systems.</p>
          <button>BEGIN TEST</button>
        </div>

        <div className="quick-action-card">
          <div className="quick-icon">🎯</div>
          <h3>ELITE MISSION</h3>
          <p>Deploy high-value self-mastery objectives.</p>
          <button>VIEW MISSIONS</button>
        </div>

        <div className="quick-action-card">
          <div className="quick-icon">📈</div>
          <h3>HABIT FORGE</h3>
          <p>Strengthen discipline through daily consistency.</p>
          <button>TRACK NOW</button>
        </div>
      </div>
    </section>
  );
};

export default QuickActions;
