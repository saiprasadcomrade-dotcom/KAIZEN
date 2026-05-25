import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const IntroVideo = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timerId = setTimeout(() => {
      const jwtToken = Cookies.get("jwt_token");

      if (jwtToken !== undefined) {
        navigate("/home", { replace: true });
      } else {
        navigate("/register", { replace: true });
      }
    }, 15000);

    return () => {
      clearTimeout(timerId);
    };
  }, [navigate]);

  return (
    <div className="fixed inset-0 w-full h-screen bg-black overflow-hidden flex items-center justify-center z-50">
      <video autoPlay muted playsInline className="absolute top-0 left-0 w-full h-full object-cover">
        <source
          src="https://res.cloudinary.com/dha4ipznn/video/upload/q_auto/f_auto/v1779097546/WhatsApp_Video_2026-05-14_at_4.19.07_PM_lzmkvk.mp4"
          type="video/mp4"
        />
      </video>
    </div>
  );
};

export default IntroVideo;