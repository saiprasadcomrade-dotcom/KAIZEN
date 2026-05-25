import System from './System/system';
import WhiteRoompage from './System/white room/whiteroompage';
import './index.css';

import { Routes, Route, Navigate } from 'react-router-dom';

import FocusTraining from './System/white room/whiteroomdomains/focustraining';
import DopamineReset from './System/white room/whiteroomdomains/dopaminereset';
import CognitiveTrails from './System/white room/whiteroomdomains/cognitivetrials';
import Habits from './System/white room/whiteroomdomains/habits';
import Rewards from './System/white room/whiteroomdomains/rewards';

import RegisterForm from './System/auth/RegisterForm';
import ProtectedRoute from './System/auth/ProtectedRoute';
import IntroVideo from './System/IntroVideo';

import { useState, useEffect } from 'react';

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

const DEFAULT_PLAYER_STATUS = {
  level: 1,
  xp: 0,
  rank: 'AWAKENED',
  rankImage: RANK_IMAGES['AWAKENED'],
};

const calculateLevel = (xp) => {
  if (xp < 500) return 1;
  if (xp < 1500) return 2;
  if (xp < 4000) return 3;
  if (xp < 9000) return 4;

  return 5 + Math.floor((xp - 9000) / 10000);
};

const calculateRank = (xp) => {
  if (xp >= 40000) return 'WHITE ROOM ELITE';

  if (xp >= 20000) return 'ELITE SHADOW';

  if (xp >= 9000) return 'SHADOW';

  if (xp >= 3000) return 'ASCENDANT';

  return 'AWAKENED';
};

function App() {
  const [playerStatus, setPlayerStatus] = useState(() => {
    try {
      const storedPlayerStatus = localStorage.getItem('playerStatus');

      return storedPlayerStatus
        ? JSON.parse(storedPlayerStatus)
        : DEFAULT_PLAYER_STATUS;
    } catch (error) {
      console.log('Broken localStorage data');

      return DEFAULT_PLAYER_STATUS;
    }
  });

  useEffect(() => {
    localStorage.setItem('playerStatus', JSON.stringify(playerStatus));
  }, [playerStatus]);

  const gainXP = (amount) => {
    setPlayerStatus((prev) => {
      const newXP = prev.xp + amount;

      // Temporary console log for debugging
      console.log(
        'App.jsx - gainXP called, newXP:',
        newXP,
        'prevRank:',
        prev.rank
      );

      const newRank = calculateRank(newXP);

      return {
        ...prev,
        xp: newXP,
        level: calculateLevel(newXP),
        rank: newRank,
        rankImage: RANK_IMAGES[newRank],
      };
    });
  };

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<IntroVideo />} />

        <Route path="/register" element={<RegisterForm />} />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <System />
            </ProtectedRoute>
          }
        />

        <Route path="/system" element={<Navigate to="/home" replace />} />

        <Route
          path="/whiteroompage"
          element={
            <ProtectedRoute>
              <WhiteRoompage playerStatus={playerStatus} gainXP={gainXP} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/whiteroompage/focustraining"
          element={
            <ProtectedRoute>
              <FocusTraining playerStatus={playerStatus} gainXP={gainXP} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/whiteroompage/cognitivetrials"
          element={
            <ProtectedRoute>
              <CognitiveTrails playerStatus={playerStatus} gainXP={gainXP} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/whiteroompage/dopaminereset"
          element={
            <ProtectedRoute>
              <DopamineReset playerStatus={playerStatus} gainXP={gainXP} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/whiteroompage/habits"
          element={
            <ProtectedRoute>
              <Habits playerStatus={playerStatus} gainXP={gainXP} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/whiteroompage/rewards"
          element={
            <ProtectedRoute>
              <Rewards playerStatus={playerStatus} gainXP={gainXP} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
