import WhiteRoomDomainPage from '../WhiteRoomDomainPage';

const dopamineResetData = {
  AWAKENED: [
    {
      id: 301,
      title:
        'Go 24 hours without any social media (Facebook, Instagram, Twitter, TikTok).',
      xp: 100,
    },
    {
      id: 302,
      title: 'Spend an entire evening without watching TV, movies, or YouTube.',
      xp: 120,
    },
    {
      id: 303,
      title:
        'Eat only whole, unprocessed foods for a full day. No junk food or sugary snacks.',
      xp: 150,
    },
    {
      id: 304,
      title:
        'Take a 30-minute walk outside without listening to music or podcasts.',
      xp: 180,
    },
    {
      id: 305,
      title:
        'Delete the three most distracting apps from your phone for one week.',
      xp: 200,
    },
    {
      id: 306,
      title:
        'Read a physical book for 30 minutes instead of browsing the internet.',
      xp: 220,
    },
    {
      id: 307,
      title:
        'Practice 10 minutes of mindful boredom: sit and do nothing, just observe your thoughts.',
      xp: 240,
    },
    {
      id: 308,
      title:
        'Turn off all notifications on your phone and computer for an entire day.',
      xp: 260,
    },
    {
      id: 309,
      title:
        'Delay your morning coffee or tea by one hour to reset your caffeine dependence.',
      xp: 280,
    },
    {
      id: 310,
      title:
        'Complete a workout or a difficult chore before allowing yourself any form of entertainment.',
      xp: 300,
    },
  ],
  ASCENDANT: [
    {
      id: 311,
      title:
        'Complete a 48-hour "dopamine fast": no social media, video games, junk food, or adult content.',
      xp: 350,
    },
    {
      id: 312,
      title:
        'Spend a full day consuming only "boring" content: read textbooks, documentaries, or academic papers.',
      xp: 400,
    },
    {
      id: 313,
      title:
        'Take a cold shower for at least 2 minutes to build mental resilience.',
      xp: 450,
    },
    {
      id: 314,
      title:
        'Go an entire week without listening to music with lyrics, opting for instrumental or silence.',
      xp: 500,
    },
    {
      id: 315,
      title:
        'Write a 1,000-word essay or journal entry by hand, without using a computer.',
      xp: 550,
    },
    {
      id: 316,
      title:
        'Practice intermittent fasting for a 16:8 window for three consecutive days.',
      xp: 600,
    },
    {
      id: 317,
      title:
        'Meditate for 30 minutes straight, focusing on maintaining a clear and empty mind.',
      xp: 650,
    },
    {
      id: 318,
      title:
        'Leave your phone at home and navigate to a new location using only a physical map or directions.',
      xp: 700,
    },
    {
      id: 319,
      title:
        'Engage in a creative hobby that requires patience and effort (e.g., painting, woodworking) for 2 hours.',
      xp: 750,
    },
    {
      id: 320,
      title:
        'For one week, only check your email and messages at two specific, scheduled times per day.',
      xp: 800,
    },
  ],
  SHADOW: [
    {
      id: 321,
      title:
        'Complete a 72-hour "monk mode" protocol: minimal talking, no digital entertainment, focused work.',
      xp: 1000,
    },
    {
      id: 322,
      title: 'Spend a full weekend in nature with no electronic devices.',
      xp: 1100,
    },
    {
      id: 323,
      title:
        'Abstain from all forms of processed sugar and caffeine for one full week.',
      xp: 1200,
    },
    {
      id: 324,
      title:
        'Build something complex and useful from scratch without following a step-by-step tutorial.',
      xp: 1300,
    },
    {
      id: 325,
      title:
        'Practice a full day of silence, communicating only when absolutely necessary and in writing.',
      xp: 1400,
    },
    {
      id: 326,
      title:
        'Master the art of enjoying your own company by spending a full day in solitude without planned distractions.',
      xp: 1500,
    },
    {
      id: 327,
      title:
        'Re-sensitize your reward system by only allowing rewards after completing your most difficult tasks for a week.',
      xp: 1600,
    },
    {
      id: 328,
      title: 'Read a challenging, full-length book in a single weekend.',
      xp: 1700,
    },
    {
      id: 329,
      title:
        'Engage in a physically grueling endurance activity that pushes your pain tolerance.',
      xp: 1800,
    },
    {
      id: 330,
      title:
        'For one month, eliminate your single worst dopamine-driven habit completely.',
      xp: 2000,
    },
  ],
  'ELITE SHADOW': [
    {
      id: 331,
      title:
        'Undertake a 7-day full dopamine detox, consuming only water and plain, essential food.',
      xp: 2500,
    },
    {
      id: 332,
      title:
        'Live for a week with a "Spartan" lifestyle: minimal possessions, simple food, hard physical training.',
      xp: 2700,
    },
    {
      id: 333,
      title:
        'Create a significant project that requires deep, sustained effort over a month, with no instant gratification.',
      xp: 3000,
    },
    {
      id: 334,
      title:
        'Practice voluntary discomfort daily for a month (e.g., cold showers, fasting, intense exercise).',
      xp: 3200,
    },
    {
      id: 335,
      title:
        'Achieve a state where boredom is no longer a negative feeling, but an opportunity for reflection.',
      xp: 3500,
    },
    {
      id: 336,
      title:
        'Sever your emotional attachment to external validation by not sharing any achievements for a month.',
      xp: 3700,
    },
    {
      id: 337,
      title:
        'Your baseline level of contentment is now independent of external stimuli. Maintain this for a week.',
      xp: 4000,
    },
    {
      id: 338,
      title:
        'Deliberately choose the most difficult path to a goal to build maximum discipline.',
      xp: 4200,
    },
    {
      id: 339,
      title:
        'Your impulses are now tools you can observe, not commands you must obey. Prove this in a high-temptation scenario.',
      xp: 4500,
    },
    {
      id: 340,
      title:
        'Design and complete a personalized 30-day "Discipline Protocol" that fundamentally rewires your reward circuitry.',
      xp: 5000,
    },
  ],
  'WHITE ROOM ELITE': [
    {
      id: 341,
      title:
        'You have achieved baseline control. Your drive is now entirely intrinsic and directed by will.',
      xp: 6000,
    },
    {
      id: 342,
      title:
        'Live for a month without any form of passive entertainment, finding fulfillment only in creation and effort.',
      xp: 6500,
    },
    {
      id: 343,
      title:
        'Your ability to delay gratification is near-infinite. Set a goal one year in the future and work towards it without intermediate rewards.',
      xp: 7000,
    },
    {
      id: 344,
      title:
        'Your mind is a fortress. You are immune to the lure of cheap dopamine. Prove this by living in a modern city for a week without partaking in any of its consumerist temptations.',
      xp: 7500,
    },
    {
      id: 345,
      title:
        'You can now generate motivation and focus at will, without any external triggers.',
      xp: 8000,
    },
    {
      id: 346,
      title:
        'Mentor another individual through a complete dopamine reset, guiding them to baseline control.',
      xp: 8500,
    },
    {
      id: 347,
      title:
        'Your natural state is one of calm, focused energy. The noise of the modern world no longer affects you.',
      xp: 9000,
    },
    {
      id: 348,
      title:
        'You find more pleasure in a difficult problem solved than in any sensory indulgence.',
      xp: 9500,
    },
    {
      id: 349,
      title:
        "You have successfully reprogrammed your brain's reward system. It now serves your highest goals, not your basest instincts.",
      xp: 10000,
    },
    {
      id: 350,
      title:
        'Complete the White Room Asceticism Trial: A 30-day period of extreme discipline that proves your complete detachment from external reward systems.',
      xp: 12000,
    },
  ],
};

const DopamineReset = ({ playerStatus, gainXP }) => {
  return (
    <WhiteRoomDomainPage
      domainTitle="DOPAMINE RESET"
      domainSubtitle="Recalibrate your mind and reclaim your natural drive."
      tasksData={dopamineResetData}
      playerStatus={playerStatus}
      gainXP={gainXP}
      domainId="dopamine-reset"
    />
  );
};

export default DopamineReset;
