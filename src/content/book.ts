export type Section = {
  id: string;
  title: string;
  summary: string;
  content: string[];
  exercises?: string[];
  reflection?: string;
};

export type Chapter = {
  slug: string;
  title: string;
  subtitle: string;
  quote: {
    text: string;
    author: string;
  };
  keyIdeas: string[];
  sections: Section[];
  challenge: {
    title: string;
    description: string;
    steps: string[];
  };
  reflectionPrompts: string[];
  resources: string[];
};

export const bookTitle = "The Discipline Framework";

export const bookSubtitle =
  "A practical system for building unstoppable focus, unshakable habits, and a life aligned with your highest priorities.";

export const bookOverview =
  "This self-directed book guides you through the foundational pillars of disciplined living. Each chapter blends principle-driven insights with structured exercises designed to convert clarity into action. Work through the material at your own pace, and treat every reflection as a commitment to your future self.";

export const pillars = [
  {
    title: "Intentional Clarity",
    description:
      "Define success on your own terms, translate it into compelling outcomes, and refuse to drift on the agenda of others.",
  },
  {
    title: "Focused Execution",
    description:
      "Guard your attention, protect deep work, and build routines that prioritize the right work rather than busy work.",
  },
  {
    title: "Rhythmic Discipline",
    description:
      "Anchor your days in rituals, cadence, and rest cycles so discipline becomes a sustainable pattern instead of a sprint.",
  },
  {
    title: "Adaptive Resilience",
    description:
      "Respond to setbacks with learning, not self-judgment. Channel adversity into refined strategy and fortified mindset.",
  },
];

export const universalRules = [
  {
    title: "Act from commitments, not feelings.",
    explanation:
      "Momentum grows when actions follow a stable promise. Use feelings as signals, not commands.",
  },
  {
    title: "Design your environment for the person you are becoming.",
    explanation:
      "Default behaviors follow surroundings. Architect cues, tools, and boundaries that make the disciplined choice obvious.",
  },
  {
    title: "Measure progress by systems completed, not outcomes imagined.",
    explanation:
      "Consistent systems compound results. Outcomes are lagging indicators; systems tell you if the work is happening now.",
  },
  {
    title: "Recover like a professional.",
    explanation:
      "The disciplined life balances intensity with rejuvenation. Protect sleep, reflection, and joyful connection.",
  },
];

export const chapters: Chapter[] = [
  {
    slug: "01-ignite-your-core-purpose",
    title: "Ignite Your Core Purpose",
    subtitle: "Craft meaning that outlasts motivation.",
    quote: {
      text: "Discipline is choosing between what you want now and what you want most.",
      author: "Abraham Lincoln",
    },
    keyIdeas: [
      "Purpose clarifies priorities and filters distractions.",
      "A vivid why sustains disciplined action when motivation fades.",
      "Clarity scales when it is written, reviewed, and shared.",
    ],
    sections: [
      {
        id: "vision-map",
        title: "Design Your Vision Map",
        summary:
          "Translate your deepest personal drivers into tangible outcomes that shape everyday decisions.",
        content: [
          "List three areas of life that demand your best attention this year (e.g., health, craft, relationships).",
          "Describe what success looks like in each area with sensory and emotional detail. Avoid vague statements; write scenes you can imagine.",
          "For every scene, note the stake: what becomes possible if achieved, and what is at risk if neglected.",
        ],
        exercises: [
          "Summarize your entire vision in three declarative sentences beginning with \"I commit to...\".",
          "Create a weekly reminder to read this vision every Monday morning before checking messages.",
        ],
        reflection:
          "Where have you seen yourself drift from this vision in the past, and which boundary will you enforce differently this time?",
      },
      {
        id: "values-to-behavior",
        title: "Bridge Values to Behaviors",
        summary:
          "Convert principles into specific daily standards that act as decision-making heuristics.",
        content: [
          "List your five highest values and define what each one demands in terms of behavior.",
          "Choose one non-negotiable action that proves each value this week.",
          "Decide one consequence for violating each action. Commit publicly to someone you respect.",
        ],
      },
    ],
    challenge: {
      title: "Purpose Alignment Sprint",
      description:
        "Condense your vision into a shareable artifact and practice living from it for seven consecutive days.",
      steps: [
        "Create a single-page document or slide with your three commitments, one supporting image, and daily standards.",
        "Share it with a trusted partner and ask for accountability.",
        "Review adherence each evening and note one micro-adjustment for the next day.",
      ],
    },
    reflectionPrompts: [
      "Which component of your vision felt the most energizing to write? Why?",
      "What friction appeared when you translated values into daily actions?",
      "How will you keep your purpose visible when your schedule becomes crowded?",
    ],
    resources: [
      'Book: "Atomic Habits" by James Clear - chapters on identity and habit formation.',
      "Article: \"The Crossroads of Should and Must\" by Elle Luna.",
      "Podcast: \"Finding Mastery\" episode with Michael Gervais on crafting a personal philosophy.",
    ],
  },
  {
    slug: "02-master-your-focus",
    title: "Master Your Focus",
    subtitle: "Protect the mental space where deep work happens.",
    quote: {
      text: "You will never reach your destination if you stop and throw stones at every dog that barks.",
      author: "Winston Churchill",
    },
    keyIdeas: [
      "Attention is your scarcest resource; guard it with structured rituals.",
      "Context switching is the silent killer of meaningful output.",
      "Focus is a muscle; train it with intentional constraints and recovery.",
    ],
    sections: [
      {
        id: "attention-audit",
        title: "Run an Attention Audit",
        summary:
          "Discover where your focus leaks so you can patch the holes with deliberate systems.",
        content: [
          "Track your focus for three days, noting every interruption and its trigger.",
          "Categorize interruptions: internal (thoughts, urges) vs. external (messages, people, noise).",
          "Identify the top three repeat offenders and design a preventative protocol for each.",
        ],
        exercises: [
          "Establish a morning activation ritual that locks in your first 120 minutes of deep work.",
          "Create focus blocks in your calendar with a visible name like \"Build\", \"Learn\", or \"Ship\".",
        ],
      },
      {
        id: "focus-tools",
        title: "Engineer Focus Tools",
        summary:
          "Use the right mix of physical, digital, and mental tools to maintain deep work capacity.",
        content: [
          "Adopt a single capture system (digital or analog) for incoming ideas to prevent mental tab overload.",
          "Design a shutdown ritual that closes loops, logs tasks, and clears your workspace every evening.",
          "Pair focus practices with recovery: micro-breaks, breathing patterns, and posture resets.",
        ],
        reflection:
          "When are you tempted to multitask, and what signal will you use to return to singular focus?",
      },
    ],
    challenge: {
      title: "Deep Work Interval Training",
      description:
        "Build a personalized cadence of 60-90 minute focus intervals paired with short recovery resets.",
      steps: [
        "Plan three focus intervals for your next workday with a single objective each.",
        "Disable notifications, close irrelevant tabs, and create a physical cue (e.g., headphones on).",
        "After each interval, log progress, note distractions, and adjust your environment for the next round.",
      ],
    },
    reflectionPrompts: [
      "Which distraction triggers were most surprising during your audit?",
      "How did your output change when you honored focus blocks?",
      "What element of your shutdown ritual created the most mental clarity?",
    ],
    resources: [
      "Book: \"Deep Work\" by Cal Newport.",
      "Tool: Brain.fm or Focus@Will for soundscapes designed for flow.",
      "Article: Nir Eyal on distraction and forming traction routines.",
    ],
  },
  {
    slug: "03-systemize-discipline",
    title: "Systemize Discipline",
    subtitle: "Convert intentions into rituals that run on autopilot.",
    quote: {
      text: "We do not rise to the level of our goals, we fall to the level of our systems.",
      author: "James Clear",
    },
    keyIdeas: [
      "Discipline becomes sustainable when driven by frictionless systems.",
      "Link new habits to existing anchors to reduce the activation energy required.",
      "Measure your adherence visibly so streaks become self-reinforcing.",
    ],
    sections: [
      {
        id: "habit-architecture",
        title: "Architect High-Leverage Habits",
        summary:
          "Design habits that create asymmetric benefits across multiple life domains.",
        content: [
          "List three keystone habits that, when consistent, make everything else easier.",
          "Map each habit to a trigger (preceding action), routine (behavior), and reward (immediate payoff).",
          "Remove friction by preparing the environment in advance (lay out tools, pre-schedule sessions, automate reminders).",
        ],
      },
      {
        id: "tracking-discipline",
        title: "Track With Discipline Boards",
        summary:
          "Visual feedback loops keep your systems honest and encourage micro-celebrations.",
        content: [
          "Create a visible tracker - whiteboard, Notion database, or printed grid - for your keystone habits.",
          "Define what counts as a successful rep in unambiguous terms.",
          "Add a weekly review to analyze patterns, celebrate wins, and adjust protocols.",
        ],
        reflection:
          "Which habit metric will you never sacrifice, and how will you protect its status during stressful weeks?",
      },
    ],
    challenge: {
      title: "21-Day Discipline Loop",
      description:
        "Run a three-week experiment with your keystone habits and document daily adherence.",
      steps: [
        "Select two keystone habits and commit to daily execution for 21 days.",
        "Log adherence immediately after each habit to reinforce identity.",
        "Conduct a weekly retrospective to study what helped, what hindered, and what to iterate.",
      ],
    },
    reflectionPrompts: [
      "What environmental change produced the greatest lift in habit consistency?",
      "How did visual tracking influence your desire to maintain streaks?",
      "Which habit revealed hidden limiting beliefs about who you are becoming?",
    ],
    resources: [
      "Worksheet: Habit Scorecard Template by James Clear.",
      "App: Streaks or Habitica for gamified habit tracking.",
      "Article: \"Systems Over Goals\" by Tiago Forte.",
    ],
  },
  {
    slug: "04-fortify-resilience",
    title: "Fortify Resilience",
    subtitle: "Convert adversity into adaptive growth loops.",
    quote: {
      text: "The oak fought the wind and was broken, the willow bent when it must and survived.",
      author: "Robert Jordan",
    },
    keyIdeas: [
      "Resilience thrives on proactive recovery and reframed narratives.",
      "Stress becomes leverage when paired with strategic rest and reflection.",
      "Community and mentorship accelerate your bounce-back velocity.",
    ],
    sections: [
      {
        id: "stress-inventory",
        title: "Inventory Your Stress Signals",
        summary:
          "Recognize early warning signs before stress compounds into burnout.",
        content: [
          "Track physiological and emotional signals that indicate escalating stress.",
          "List recurring scenarios that trigger reactive habits or self-sabotage.",
          "Design a reset protocol for each signal (breathing sequence, walk, journaling prompt).",
        ],
      },
      {
        id: "reframe-and-grow",
        title: "Reframe and Grow",
        summary:
          "Use structured reflection to distill lessons and convert setbacks into strategic insight.",
        content: [
          "After every obstacle, run the RISE debrief: (R)ecount facts, (I)dentify emotions, (S)pot leverage, (E)xperiment forward.",
          "Document the belief that held you back and rewrite it as a competitor statement that empowers action.",
          "Share your lesson with a peer or mentor to reinforce ownership and invite perspective.",
        ],
        exercises: [
          "Build a personal resilience playlist - songs, quotes, or speeches that re-center your mindset within minutes.",
          "Schedule a quarterly resilience retreat day dedicated to restoration and strategy.",
        ],
      },
    ],
    challenge: {
      title: "Resilience Debrief Loop",
      description:
        "For one month, debrief a weekly challenge using the RISE framework and document the experiment you run next.",
      steps: [
        "Identify one challenge from the past week and journal through the RISE framework.",
        "Extract a single insight and translate it into a behavior to test over the next week.",
        "Share your insight and planned experiment with an accountability partner.",
      ],
    },
    reflectionPrompts: [
      "Which stress signal do you most often ignore, and what consequence does it carry?",
      "How did reframing an obstacle alter your energy and next action?",
      "Who can you enlist to ensure resilience remains a shared, supported practice?",
    ],
    resources: [
      "Book: \"The Obstacle Is the Way\" by Ryan Holiday.",
      "App: Breathwrk for guided nervous system resets.",
      "Podcast: \"The Science of Happiness\" by Greater Good Science Center.",
    ],
  },
];

export const furtherIntegration = [
  {
    title: "Monthly Calibration Review",
    description:
      "Set aside a focused block at the start of each month to revisit your vision map, celebrate wins, and re-align goals with realities.",
  },
  {
    title: "Quarterly Focus Reset",
    description:
      "Choose one pillar each quarter to emphasize. Deepen routines, upgrade tools, and measure specific gains in that domain.",
  },
  {
    title: "Annual Resilience Retreat",
    description:
      "Design a personal retreat or join a mastermind that mixes reflection, physical challenge, and strategic planning.",
  },
];
