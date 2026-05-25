import WhiteRoomDomainPage from '../WhiteRoomDomainPage';

const rewardsData = {
  AWAKENED: [
    {
      id: 401,
      title:
        'Define a small, meaningful reward for completing all your weekly tasks.',
      xp: 100,
    },
    {
      id: 402,
      title:
        'Practice delaying a small gratification (e.g., a snack) by 30 minutes after the urge arises.',
      xp: 120,
    },
    {
      id: 403,
      title:
        'Create a "reward menu" with a list of healthy, non-destructive rewards for achievements.',
      xp: 150,
    },
    {
      id: 404,
      title:
        "For one week, only allow yourself a specific leisure activity (e.g., watching a show) after you've finished your most important task of the day.",
      xp: 180,
    },
    {
      id: 405,
      title:
        'Identify one "perverse incentive" in your life, where a reward is encouraging a bad habit.',
      xp: 200,
    },
    {
      id: 406,
      title:
        'At the end of the day, write down one thing you did that you are proud of, as a form of self-reward.',
      xp: 220,
    },
    {
      id: 407,
      title:
        'Set a small weekly goal and reward yourself only if you hit it 100%.',
      xp: 240,
    },
    {
      id: 408,
      title:
        'Instead of a material reward, reward yourself with an experience (e.g., a long walk, a bath).',
      xp: 260,
    },
    {
      id: 409,
      title:
        'Practice "temptation bundling": pair a desirable activity with a necessary but less desirable one.',
      xp: 280,
    },
    {
      id: 410,
      title: 'Complete a 7-day challenge where all rewards are non-digital.',
      xp: 300,
    },
  ],
  ASCENDANT: [
    {
      id: 411,
      title:
        'Shift your focus from outcome to process. Reward yourself for the effort put in, not just the result.',
      xp: 350,
    },
    {
      id: 412,
      title:
        'Complete a difficult month-long goal and give yourself a significant, pre-planned reward.',
      xp: 400,
    },
    {
      id: 413,
      title:
        'Practice finding satisfaction in the work itself, without needing an external reward for a full day.',
      xp: 450,
    },
    {
      id: 414,
      title:
        'Design a variable reward system for a habit, making the reward unpredictable to increase its potency.',
      xp: 500,
    },
    {
      id: 415,
      title:
        "For one week, eliminate all external validation as a reward (e.g., don't post achievements on social media).",
      xp: 550,
    },
    {
      id: 416,
      title:
        'Use the satisfaction of a clean workspace or an organized calendar as a reward.',
      xp: 600,
    },
    {
      id: 417,
      title:
        'Set up a system where you "earn" your leisure time by completing productive tasks.',
      xp: 650,
    },
    {
      id: 418,
      title:
        'Reward a week of perfect discipline with a full day of guilt-free rest and recovery.',
      xp: 700,
    },
    {
      id: 419,
      title:
        'Analyze how your current reward systems might be undermining your long-term goals.',
      xp: 750,
    },
    {
      id: 420,
      title:
        'Create a "progress jar": write down every small win and read them at the end of the month as a reward.',
      xp: 800,
    },
  ],
  SHADOW: [
    {
      id: 421,
      title:
        'Your primary reward is now the feeling of self-mastery. Meditate on this concept for 20 minutes.',
      xp: 1000,
    },
    {
      id: 422,
      title:
        'Set a 90-day goal and define a reward that reflects the magnitude of the achievement.',
      xp: 1100,
    },
    {
      id: 423,
      title:
        'Completely detach your sense of self-worth from the outcome of your efforts for one week.',
      xp: 1200,
    },
    {
      id: 424,
      title:
        'The act of overcoming a difficult challenge is now its own reward. Seek out and conquer one such challenge.',
      xp: 1300,
    },
    {
      id: 425,
      title:
        'Design an "anti-reward" system, where failing to meet a standard results in a negative (but constructive) consequence.',
      xp: 1400,
    },
    {
      id: 426,
      title:
        'Find joy and satisfaction in monotony and repetitive, difficult work.',
      xp: 1500,
    },
    {
      id: 427,
      title:
        'Your reward system is now fully intrinsic. You no longer need external incentives to perform.',
      xp: 1600,
    },
    {
      id: 428,
      title:
        'Reward your discipline by teaching your reward system to someone else.',
      xp: 1700,
    },
    {
      id: 429,
      title:
        'Set a goal so ambitious that the journey itself becomes the primary reward.',
      xp: 1800,
    },
    {
      id: 430,
      title:
        'Live a full month where your only reward is the progress you make towards your ultimate vision.',
      xp: 2000,
    },
  ],
  'ELITE SHADOW': [
    {
      id: 431,
      title:
        'Your reward system is now a tool you wield, not a system you are subject to. Manipulate it to achieve a difficult goal.',
      xp: 2500,
    },
    {
      id: 432,
      title:
        'The concept of "reward" is now secondary to the concept of "duty" and "purpose".',
      xp: 2700,
    },
    {
      id: 433,
      title:
        'Design a reward system for a small team or group to improve their collective performance.',
      xp: 3000,
    },
    {
      id: 434,
      title:
        'Your ability to delay gratification is now a strategic weapon. Use it to achieve a long-term competitive advantage.',
      xp: 3200,
    },
    {
      id: 435,
      title:
        'You find equal satisfaction in both the struggle and the victory.',
      xp: 3500,
    },
    {
      id: 436,
      title:
        'The only reward you now seek is the alignment of your actions with your highest values.',
      xp: 3700,
    },
    {
      id: 437,
      title:
        'You can now work for extended periods at peak performance without any thought of reward.',
      xp: 4000,
    },
    {
      id: 438,
      title:
        'Your internal validation is so strong that external praise or criticism has no effect on your motivation.',
      xp: 4200,
    },
    {
      id: 439,
      title:
        'Set a "legacy" goal, one that will provide value long after you are gone, and make that your primary focus.',
      xp: 4500,
    },
    {
      id: 440,
      title:
        'You have transcended the need for conventional rewards. Your purpose is your driving force.',
      xp: 5000,
    },
  ],
  'WHITE ROOM ELITE': [
    {
      id: 441,
      title:
        'The distinction between work and reward has dissolved. Every action is an expression of your purpose.',
      xp: 6000,
    },
    {
      id: 442,
      title:
        'Your reward is seeing your vision for the world come to fruition through your efforts.',
      xp: 6500,
    },
    {
      id: 443,
      title:
        'You can now architect the incentive structures of entire systems to drive optimal behavior.',
      xp: 7000,
    },
    {
      id: 444,
      title: 'You are a master of human (and your own) motivation.',
      xp: 7500,
    },
    {
      id: 445,
      title: 'Your satisfaction comes from the execution of the perfect plan.',
      xp: 8000,
    },
    {
      id: 446,
      title:
        'You no longer chase rewards; you embody the values that make rewards irrelevant.',
      xp: 8500,
    },
    {
      id: 447,
      title:
        'Your actions are in perfect harmony with your long-term vision, a state of being that is its own reward.',
      xp: 9000,
    },
    {
      id: 448,
      title:
        'You can derive immense satisfaction from the most mundane tasks, seeing them as part of a greater whole.',
      xp: 9500,
    },
    {
      id: 449,
      title:
        'You have achieved a state of "autotelic" existence: the activity itself is the reward.',
      xp: 10000,
    },
    {
      id: 450,
      title:
        'Complete the White Room Legacy Protocol: Initiate a project whose positive impact will outlive you.',
      xp: 12000,
    },
  ],
};

const Rewards = ({ playerStatus, gainXP }) => {
  return (
    <WhiteRoomDomainPage
      domainTitle="REWARD SYSTEM"
      domainSubtitle="Align incentives with your highest goals."
      tasksData={rewardsData}
      playerStatus={playerStatus}
      gainXP={gainXP}
      domainId="rewards"
    />
  );
};

export default Rewards;
