import { Link } from 'react-router-dom';
import './whiteRoom.css';

const WhiteRoom = () => {
  return (
    <div className="white-room">
      <Link to="/whiteroompage">
        <img
          src="https://res.cloudinary.com/dha4ipznn/image/upload/q_auto/f_auto/v1778680406/ChatGPT_Image_May_11_2026_10_44_09_PM_m1mopy.png"
          alt="white room"
          className="white-room-image"
          alt="White Room Access Gate"
        />
      </Link>
    </div>
  );
};
export default WhiteRoom;
