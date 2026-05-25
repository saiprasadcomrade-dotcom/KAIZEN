import './playerstatus.css';

const DEFAULT_RANK_IMAGE =
  'https://res.cloudinary.com/dha4ipznn/image/upload/v1778852945/ChatGPT_Image_May_14_2026_06_29_09_PM_wt1r4i.png';

const PlayerStatus = ({ playerStatus }) => {
  const status = playerStatus || {
    level: 1,
    xp: 0,
    rank: 'AWAKENED',
    rankImage: DEFAULT_RANK_IMAGE,
  };

  const getRankRange = (xp) => {
    if (xp < 3000) return [0, 3000];

    if (xp < 9000) return [3000, 9000];

    if (xp < 20000) return [9000, 20000];

    if (xp < 40000) return [20000, 40000];

    return [40000, 40000];
  };

  const [currentMinXP, currentMaxXP] =
    getRankRange(status.xp);

  const progressPercent =
    status.xp >= 40000
      ? 100
      : Math.round(
          ((status.xp - currentMinXP) /
            (currentMaxXP - currentMinXP)) *
            100
        );

  return (
    <div className="status-card">
      <h3 className="status-title">YOUR STATUS</h3>

      <div className="status-emblem">
        <img
          src={status.rankImage || DEFAULT_RANK_IMAGE}
          alt={status.rank}
          className="elite-logo"
        />
      </div>

      <h2 className="elite-rank">
        {status.rank}
      </h2>

      <div className="level-badge">
        LEVEL {status.level}
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <span>XP PROGRESS</span>

          <span>
            {status.xp} / {currentMaxXP}
          </span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${progressPercent}%`,
            }}
          ></div>
        </div>
      </div>

      <div className="discipline-section">
        <div className="circle-progress">
          <div className="circle-inner"></div>
        </div>
      </div>

      <div className="streak-section">
        <p className="section-label">
          STREAK
        </p>

        <h3 className="streak-value">
          🔥 23 Days
        </h3>

        <p className="section-subtext">
          Keep it alive.
        </p>
      </div>

      <div className="rank-section">
        <p className="section-label">
          RANK PROGRESSION
        </p>

        <div className="rank-line">
          <div className="rank-point active"></div>
          <div className="rank-point active"></div>
          <div className="rank-point"></div>
          <div className="rank-point"></div>
          <div className="rank-point"></div>
        </div>

        <div className="rank-labels">
          <span>AWAKENED</span>

          <span>{status.rank}</span>
        </div>
      </div>
    </div>
  );
};

export default PlayerStatus;