import WhiteRoomDomainPage from '../WhiteRoomDomainPage';

const habitsData = {
  AWAKENED: [
    {
      id: 101,
      title:
        'Define one keystone habit you want to build (e.g., exercise, reading).',
      xp: 100,
    },
    {
      id: 102,
      title:
        'Use the "Two-Minute Rule" to start your new habit for 3 consecutive days.',
      xp: 120,
    },
    {
      id: 103,
      title:
        'Design your environment to make your new habit obvious (e.g., lay out workout clothes).',
      xp: 150,
    },
    {
      id: 104,
      title:
        'Track your new habit for one week using a simple "X" on a calendar.',
      xp: 180,
    },
    {
      id: 105,
      title:
        'Practice "habit stacking": link your new habit to an existing one (e.g., "After I brush my teeth, I will meditate").',
      xp: 200,
    },
    {
      id: 106,
      title:
        'Identify the cue, craving, response, and reward for one of your bad habits.',
      xp: 220,
    },
    {
      id: 107,
      title:
        'Increase the friction for a bad habit (e.g., put the TV remote in another room).',
      xp: 240,
    },
    {
      id: 108,
      title:
        'Read one chapter of "Atomic Habits" or a similar book on habit formation.',
      xp: 260,
    },
    {
      id: 109,
      title:
        'Tell one person about the new habit you are trying to build to create accountability.',
      xp: 280,
    },
    {
      id: 110,
      title:
        'Complete a 7-day streak of your new keystone habit without breaking the chain.',
      xp: 300,
    },
  ],
  ASCENDANT: [
    {
      id: 111,
      title: 'Maintain a 21-day streak for your keystone habit.',
      xp: 350,
    },
    {
      id: 112,
      title: 'Implement the "Never Miss Twice" rule for one month.',
      xp: 400,
    },
    {
      id: 113,
      title:
        'Create a "temptation bundle" by pairing an action you want to do with an action you need to do.',
      xp: 450,
    },
    {
      id: 114,
      title:
        'Automate a good habit (e.g., set up automatic bill payments, prepare meals for the week).',
      xp: 500,
    },
    {
      id: 115,
      title:
        'Join a group or community where your desired behavior is the normal behavior.',
      xp: 550,
    },
    {
      id: 116,
      title:
        "Conduct a weekly habit review for a month, analyzing what went well and what didn't.",
      xp: 600,
    },
    {
      id: 117,
      title:
        'Replace one bad habit with a good one that provides a similar reward.',
      xp: 650,
    },
    {
      id: 118,
      title:
        'Design and sign a "Habit Contract" with yourself, outlining rewards and punishments.',
      xp: 700,
    },
    {
      id: 119,
      title:
        'Practice visualizing yourself successfully performing your desired habit for 10 minutes.',
      xp: 750,
    },
    {
      id: 120,
      title:
        'Successfully build a second, complementary keystone habit for 14 days.',
      xp: 800,
    },
  ],
  SHADOW: [
    {
      id: 121,
      title:
        'Maintain a 66-day streak for your keystone habit, the average time for a habit to become automatic.',
      xp: 1000,
    },
    {
      id: 122,
      title:
        'Create a complete "identity-based" habit system (e.g., "I am an athlete" instead of "I want to work out").',
      xp: 1100,
    },
    {
      id: 123,
      title:
        'Perform a "habit audit" of your entire day, categorizing each action as positive, negative, or neutral.',
      xp: 1200,
    },
    {
      id: 124,
      title:
        'Master your habit to the point where you can perform it even on days with low motivation or high stress.',
      xp: 1300,
    },
    {
      id: 125,
      title:
        'Teach someone else the principles of habit formation you have learned and help them start a new habit.',
      xp: 1400,
    },
    {
      id: 126,
      title:
        'Design a system to make your good habits so easy they are non-negotiable.',
      xp: 1500,
    },
    {
      id: 127,
      title:
        'Deliberately break a long-standing bad habit for 30 days straight.',
      xp: 1600,
    },
    {
      id: 128,
      title:
        'Create a "failure is not an option" system for your most important habit.',
      xp: 1700,
    },
    {
      id: 129,
      title:
        'Stack three or more positive habits into a seamless morning or evening routine.',
      xp: 1800,
    },
    {
      id: 130,
      title:
        'Live one full week where every major action is dictated by your pre-defined positive habit systems.',
      xp: 2000,
    },
  ],
  'ELITE SHADOW': [
    {
      id: 131,
      title:
        'Achieve a 100-day streak on three separate keystone habits simultaneously.',
      xp: 2500,
    },
    {
      id: 132,
      title:
        'Engineer your environment so profoundly that good habits are the path of least resistance in every room.',
      xp: 2700,
    },
    {
      id: 133,
      title:
        'Develop the discipline to consciously choose a difficult, beneficial action over an easy, detrimental one 10 times in a single day.',
      xp: 3000,
    },
    {
      id: 134,
      title:
        'Mentor a small group, guiding them to build their own successful habit systems over a month.',
      xp: 3200,
    },
    {
      id: 135,
      title:
        'Your habits have become so automatic that you perform them without conscious thought, even under duress. Maintain this for a month.',
      xp: 3500,
    },
    {
      id: 136,
      title:
        'Create and follow a "perfect day" routine, optimized for productivity and well-being, for 3 consecutive days.',
      xp: 3700,
    },
    {
      id: 137,
      title:
        'Identify a deep-seated limiting belief and build a new habit system specifically to counteract and replace it.',
      xp: 4000,
    },
    {
      id: 138,
      title:
        'Use your habit mastery to learn a complex new skill (e.g., a new language, a musical instrument) in a compressed timeframe.',
      xp: 4200,
    },
    {
      id: 139,
      title:
        'Perform a "habit reset," where you intentionally stop all but the most essential habits for a week to re-evaluate their utility.',
      xp: 4500,
    },
    {
      id: 140,
      title:
        "Your identity is now fully aligned with your habits. You don't just do them; they are who you are. Journal about this transformation.",
      xp: 5000,
    },
  ],
  'WHITE ROOM ELITE': [
    {
      id: 141,
      title:
        'Design a complete "behavioral architecture" for your life, where every system and environment is optimized for your goals.',
      xp: 6000,
    },
    {
      id: 142,
      title:
        'Maintain all core positive habits for an entire year without breaking a single chain.',
      xp: 6500,
    },
    {
      id: 143,
      title:
        'Your discipline is absolute. Willpower is no longer a factor; your systems run your life. Demonstrate this by taking on and mastering a habit others find impossible.',
      xp: 7000,
    },
    {
      id: 144,
      title:
        'Create a public work (blog, video series, course) that effectively teaches your habit-building philosophy to a wide audience.',
      xp: 7500,
    },
    {
      id: 145,
      title:
        'Achieve a state of "unconscious competence" in all major areas of your life, driven by deeply ingrained habits.',
      xp: 8000,
    },
    {
      id: 146,
      title:
        'Your habits are now so strong they positively influence the habits of those around you without direct intervention.',
      xp: 8500,
    },
    {
      id: 147,
      title:
        'Perform a "life audit" and systematically eliminate any remaining non-beneficial, automated behaviors.',
      xp: 9000,
    },
    {
      id: 148,
      title:
        'Your internal state (motivation, mood) has minimal impact on your external actions due to the robustness of your habit systems.',
      xp: 9500,
    },
    {
      id: 149,
      title:
        'You no longer "build" habits; you architect behavior. Design and implement a new, life-altering habit in under 21 days.',
      xp: 10000,
    },
    {
      id: 150,
      title:
        'Complete the White Room Habit Protocol: Live for 30 days purely based on your designed systems, achieving peak performance and well-being.',
      xp: 12000,
    },
  ],
};

const Habits = ({ playerStatus, gainXP }) => {
  return (
    <WhiteRoomDomainPage
      domainTitle="HABIT FORGE"
      domainSubtitle="Architect your behavior and build unbreakable routines."
      tasksData={habitsData}
      playerStatus={playerStatus}
      gainXP={gainXP}
      domainId="habits"
    />
  );
};

export default Habits;
