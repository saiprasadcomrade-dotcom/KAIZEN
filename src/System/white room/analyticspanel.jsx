// AnalyticsPanel.jsx
import './analyticspanel.css';

const AnalyticsPanel = () => {
  return (
    <section className="analytics-panel-wrapper">
      <h2>ANALYTICS</h2>

      <div className="analytics-grid">
        <div className="analytics-card">
          <h3>Discipline Index</h3>
          <p className="analytics-value">87%</p>
          <p className="analytics-sub">Steady momentum over 7 days</p>
        </div>

        <div className="analytics-card">
          <h3>Focus Streak</h3>
          <p className="analytics-value">12</p>
          <p className="analytics-sub">Sessions completed without breaks</p>
        </div>

        <div className="analytics-card">
          <h3>Improvement Rate</h3>
          <p className="analytics-value">+6.4%</p>
          <p className="analytics-sub">Weekly performance uplift</p>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsPanel;
