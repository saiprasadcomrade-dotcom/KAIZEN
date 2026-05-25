import WhiteRoomDomainPage from '../WhiteRoomDomainPage';

const focusTrainingData = {
  AWAKENED: [
    {
      id: 1,
      title: 'Complete a 25-minute Pomodoro session without any interruptions.',
      xp: 100,
    },
    {
      id: 2,
      title: 'Read 10 pages of a non-fiction book with full concentration.',
      xp: 120,
    },
    {
      id: 3,
      title:
        'Spend the first 30 minutes of your day without checking your phone.',
      xp: 150,
    },
    {
      id: 4,
      title:
        'Practice 15 minutes of silent meditation, focusing only on your breath.',
      xp: 180,
    },
    {
      id: 5,
      title:
        'Work on a single task for 45 minutes without switching tabs or applications.',
      xp: 200,
    },
    {
      id: 6,
      title:
        'Write a daily plan with your top 3 priorities before starting any work.',
      xp: 220,
    },
    {
      id: 7,
      title:
        'Turn off all non-essential notifications on your phone for 3 hours straight.',
      xp: 240,
    },
    {
      id: 8,
      title: 'Listen to a 20-minute podcast or lecture without multitasking.',
      xp: 260,
    },
    {
      id: 9,
      title:
        'At the end of the day, write down three moments where you lost focus and why.',
      xp: 280,
    },
    {
      id: 10,
      title:
        'Avoid all short-form video content (Reels, Shorts, TikTok) for an entire evening.',
      xp: 300,
    },
  ],
  ASCENDANT: [
    {
      id: 11,
      title:
        'Complete a 90-minute deep work session on a single, challenging project.',
      xp: 350,
    },
    {
      id: 12,
      title:
        'Read a complex article or chapter and write a one-page summary by hand.',
      xp: 400,
    },
    {
      id: 13,
      title:
        'Spend an entire day with your phone on grayscale mode to reduce its appeal.',
      xp: 450,
    },
    {
      id: 14,
      title:
        'Practice a 45-minute "do nothing" meditation, observing thoughts without engagement.',
      xp: 500,
    },
    {
      id: 15,
      title: 'Go a full 24 hours without accessing any social media platforms.',
      xp: 550,
    },
    {
      id: 16,
      title:
        'Complete a physically demanding workout without listening to music or podcasts.',
      xp: 600,
    },
    {
      id: 17,
      title:
        'Dedicate a 2-hour block to learning a new skill with no distractions.',
      xp: 650,
    },
    {
      id: 18,
      title:
        'Plan your entire week in detail, allocating specific time blocks for all major tasks.',
      xp: 700,
    },
    {
      id: 19,
      title: 'Work for 4 hours with only one 15-minute break in between.',
      xp: 750,
    },
    {
      id: 20,
      title:
        'Identify your single biggest time-wasting habit and abstain from it for 48 hours.',
      xp: 800,
    },
  ],
  SHADOW: [
    {
      id: 21,
      title:
        'Complete a 4-hour "monk mode" session: no music, no notifications, just pure work.',
      xp: 1000,
    },
    {
      id: 22,
      title:
        'Read 50 pages of a dense, philosophical or scientific text in one sitting.',
      xp: 1100,
    },
    {
      id: 23,
      title:
        'Spend an entire weekend with your phone turned off and stored away.',
      xp: 1200,
    },
    {
      id: 24,
      title:
        'Build a complex feature or solve a difficult problem without consulting external tutorials.',
      xp: 1300,
    },
    {
      id: 25,
      title:
        'Practice a full day of "input deprivation": no news, no social media, no videos, no podcasts.',
      xp: 1400,
    },
    {
      id: 26,
      title:
        'Wake up at 5 AM every day for a week and dedicate the first hour to deep work.',
      xp: 1500,
    },
    {
      id: 27,
      title:
        'Hold a conversation for 20 minutes without checking your phone or getting distracted.',
      xp: 1600,
    },
    {
      id: 28,
      title:
        'Finish an 8-hour workday simulation on a personal project during the weekend.',
      xp: 1700,
    },
    { id: 29, title: 'Memorize a complex diagram or a long poem.', xp: 1800 },
    {
      id: 30,
      title:
        'Complete a task you find incredibly boring for 90 minutes without quitting.',
      xp: 2000,
    },
  ],
  'ELITE SHADOW': [
    {
      id: 31,
      title:
        'Engage in 8 hours of uninterrupted, single-task deep work on a cognitively demanding task.',
      xp: 2500,
    },
    {
      id: 32,
      title:
        'Go on a 24-hour solo retreat with no electronic devices, only a journal and a book.',
      xp: 2700,
    },
    {
      id: 33,
      title:
        'Master a chapter of a difficult textbook to the point where you can teach it to someone else.',
      xp: 3000,
    },
    {
      id: 34,
      title:
        'Withstand a high-distraction environment (e.g., a coffee shop) for a 3-hour work block without losing focus.',
      xp: 3200,
    },
    {
      id: 35,
      title:
        'Complete a project or task from start to finish in one continuous, multi-hour session.',
      xp: 3500,
    },
    {
      id: 36,
      title:
        'Spend an entire day speaking only when necessary, practicing mindful silence.',
      xp: 3700,
    },
    {
      id: 37,
      title:
        'Maintain a strict, pre-planned schedule from waking to sleeping for 3 consecutive days.',
      xp: 4000,
    },
    {
      id: 38,
      title:
        'Deliberately work through a period of intense mental fatigue without resorting to distraction.',
      xp: 4200,
    },
    {
      id: 39,
      title:
        'Identify and systematically eliminate a major internal distraction (e.g., anxiety, daydreaming) for a day.',
      xp: 4500,
    },
    {
      id: 40,
      title:
        'Successfully complete a 7-day challenge of a difficult new habit without breaking the chain.',
      xp: 5000,
    },
  ],
  'WHITE ROOM ELITE': [
    {
      id: 41,
      title:
        'Perform a 12-hour deep work marathon with only scheduled, purposeful breaks.',
      xp: 6000,
    },
    {
      id: 42,
      title:
        'Live a full day as a "digital minimalist," using technology only for pre-approved, essential tasks.',
      xp: 6500,
    },
    {
      id: 43,
      title:
        'Create a significant, high-quality piece of work in a single day (e.g., a full app feature, a research paper draft).',
      xp: 7000,
    },
    {
      id: 44,
      title:
        'Maintain complete focus and emotional control during a high-pressure, time-sensitive task.',
      xp: 7500,
    },
    {
      id: 45,
      title:
        'Spend 48 hours in a state of "low information diet," consuming only information directly related to one goal.',
      xp: 8000,
    },
    {
      id: 46,
      title:
        'Achieve a state of "flow" for over 3 hours, losing all sense of time in a productive activity.',
      xp: 8500,
    },
    {
      id: 47,
      title:
        'Complete a full week of perfect adherence to a meticulously planned "ideal week" schedule.',
      xp: 9000,
    },
    {
      id: 48,
      title:
        'Push through a significant cognitive barrier by learning and applying a concept far outside your comfort zone.',
      xp: 9500,
    },
    {
      id: 49,
      title:
        'Achieve a full day of zero wasted time, where every action is deliberate and aligned with your goals.',
      xp: 10000,
    },
    {
      id: 50,
      title:
        'Design and complete your own personalized "White Room Protocol," a multi-day challenge that tests your ultimate focus.',
      xp: 12000,
    },
  ],
};

const FocusTraining = ({ playerStatus, gainXP }) => {
  return (
    <WhiteRoomDomainPage
      domainTitle="FOCUS TRAINING"
      domainSubtitle="Eliminate distractions and sharpen your attention."
      tasksData={focusTrainingData}
      playerStatus={playerStatus}
      gainXP={gainXP}
      domainId="focus-training"
    />
  );
};

export default FocusTraining;
