// Sidebar.jsx
import './sidebar.css';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="sidebar-container">
      <div className="sidebar-logo-section">
        <img
          src="https://res.cloudinary.com/dha4ipznn/image/upload/q_auto/f_auto/v1778683888/ChatGPT_Image_May_13_2026_08_22_40_PM_fqxsjx.png"
          alt="White Room Logo"
          className="sidebar-logo"
        />
      </div>

      <div className="sidebar-menu">
        <Link to="/whiteroompage" className="sidebar-link">
          <button className="sidebar-btn active">
            <span>🏠</span> HOME
          </button>
        </Link>

        <Link to="/whiteroompage/focustraining" className="sidebar-link">
          <button className="sidebar-btn">
            <span>🧠</span> FOCUS TRAINING
          </button>
        </Link>

        <Link to="/whiteroompage/cognitivetrials" className="sidebar-link">
          <button className="sidebar-btn">
            <span>🧩</span> COGNITIVE TRIALS
          </button>
        </Link>

        <Link to="/whiteroompage/habits" className="sidebar-link">
          <button className="sidebar-btn">
            <span>📈</span> HABITS
          </button>
        </Link>

        <Link to="/whiteroompage/rewards" className="sidebar-link">
          <button className="sidebar-btn">
            <span>🎁</span> REWARDS
          </button>
        </Link>

        <Link to="/whiteroompage/dopaminereset" className="sidebar-link">
          <button className="sidebar-btn">
            <span>🎯</span> DOPAMINE RESET
          </button>
        </Link>
      </div>

      <Link to="/home" className="sidebar-link">
        <div className="sidebar-exit-section">
          <button className="exit-btn">
            <span>↩️</span>
            <p>EXIT</p>
          </button>
        </div>
      </Link>
    </div>
  );
};

export default Sidebar;
