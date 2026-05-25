// WhiteRoomPage.jsx
import './whiteroompage.css';
import './whiteRoomLayout.css';

import Sidebar from './sidebar';
import PlayerStatus from './playerstatus';
import AnalyticsPanel from './analyticspanel';
import QuickActions from './quickaction';
import BottomPanels from './bottompanel.jsx';

const WhiteRoomPage = ({ playerStatus }) => {
  return (
    <div className="white-room-page">
      <Sidebar />
      <main className="white-room-main">
        <section className="top-status-grid">
          <div className="top-status-left">
            <PlayerStatus playerStatus={playerStatus} />
          </div>

          <div className="top-status-center" aria-hidden="true" />

          <div className="top-status-right">
            <AnalyticsPanel />
          </div>
        </section>

        <section className="bottom-performance-row">
          <div className="row-col left">
            <QuickActions />
          </div>

          <div className="row-col right">
            <BottomPanels />
          </div>
        </section>
      </main>
    </div>
  );
};

export default WhiteRoomPage;
