export const SKILL_CATEGORIES = [
  'All',
  'Graphic Design',
  'Content Creation',
  'Web Development',
  'Artificial Intelligence',
  'Communication and Public Speaking',
  'Entrepreneurship',
  'Creative Problem-Solving',
];

export const SKILLS = [
  {
    id: 'skill-graphic-design',
    name: 'Visual Storytelling & Poster Design',
    category: 'Graphic Design',
    difficulty: 'Beginner',
    duration: '3 hours',
    iconName: 'Palette',
    accentTone: 'green',
    interestTags: ['Design'],
    shortDescription:
      'Learn layout grids, typography pairing, and color balance to design bold posters and event flyers.',
    introduction:
      'Good graphic design helps ideas stand out clearly at a glance. In this learning path, you will practice visual hierarchy, spacing, and approachable color palettes using free browser-based tools or paper sketches.',
    activities: [
      'Audit three community posters and identify what draws your eye first.',
      'Build a two-font pairing kit with one display typeface and one readable body font.',
      'Sketch three thumbnail layouts before picking one to refine digitally.',
    ],
    roadmap: [
      {
        step: 'Step 1: Visual Hierarchy',
        detail: 'Arrange headline, date, and call-to-action by size and contrast.',
      },
      {
        step: 'Step 2: Color & Spacing',
        detail: 'Apply a 60-30-10 color balance and leave generous margins.',
      },
      {
        step: 'Step 3: Final Polish',
        detail: 'Export a crisp poster ready for print or digital sharing.',
      },
    ],
  },
  {
    id: 'skill-content-creation',
    name: 'Short-Form Educational Video',
    category: 'Content Creation',
    difficulty: 'Beginner',
    duration: '2.5 hours',
    iconName: 'Video',
    accentTone: 'yellow',
    interestTags: ['Content Creation'],
    shortDescription:
      'Plan clear 30-second explainers with strong hooks, simple storyboards, and crisp audio.',
    introduction:
      'Great educational videos respect the viewer’s time. You will learn how to turn a single curious question into a memorable 30-second visual story using just a phone camera and natural daylight.',
    activities: [
      'Write a three-sentence hook that sparks curiosity in the first 4 seconds.',
      'Draw a 4-panel storyboard showing what viewers see alongside what you say.',
      'Record a quiet voiceover near a window and trim out long pauses.',
    ],
    roadmap: [
      {
        step: 'Step 1: Hook & Script',
        detail: 'Distill one clear takeaway into 75 spoken words.',
      },
      {
        step: 'Step 2: Visual Framing',
        detail: 'Shoot steady clips with natural window light and clean backgrounds.',
      },
      {
        step: 'Step 3: Tight Edit',
        detail: 'Add readable captions and check pacing from start to finish.',
      },
    ],
  },
  {
    id: 'skill-web-dev',
    name: 'Modern Web Pages with HTML & CSS',
    category: 'Web Development',
    difficulty: 'Beginner',
    duration: '4 hours',
    iconName: 'Code2',
    accentTone: 'blue',
    interestTags: ['Coding'],
    shortDescription:
      'Build responsive layouts with semantic HTML, Flexbox, CSS Grid, and clean interactive components.',
    introduction:
      'Every website starts with clean structure and thoughtful styling. This path walks you through crafting a fast, accessible personal page that adapts smoothly from phones to laptops.',
    activities: [
      'Structure a personal bio page using semantic header, main, section, and footer tags.',
      'Create a responsive two-column project grid with CSS Grid and auto-fit.',
      'Add visible keyboard focus styles and accessible button contrast.',
    ],
    roadmap: [
      {
        step: 'Step 1: Semantic Structure',
        detail: 'Organize headings, links, and landmarks cleanly in HTML.',
      },
      {
        step: 'Step 2: Responsive Grid',
        detail: 'Use Flexbox and CSS Grid so cards flow naturally on any screen.',
      },
      {
        step: 'Step 3: Publish & Share',
        detail: 'Test keyboard navigation and share your live page link.',
      },
    ],
  },
  {
    id: 'skill-ai-literacy',
    name: 'Practical AI Literacy & Prompt Craft',
    category: 'Artificial Intelligence',
    difficulty: 'Beginner',
    duration: '2 hours',
    iconName: 'Cpu',
    accentTone: 'orange',
    interestTags: ['Coding', 'Problem-Solving'],
    shortDescription:
      'Understand how modern AI tools work, how to write clear instructions, and how to verify outputs.',
    introduction:
      'Artificial intelligence works best when paired with human curiosity and critical thinking. Explore how language models summarize, brainstorm, and assist—and learn when to double-check facts.',
    activities: [
      'Compare a vague prompt against a structured prompt with context and examples.',
      'Fact-check an AI-generated summary against two trusted primary sources.',
      'Draft a personal study checklist showing where AI helps and where your voice matters.',
    ],
    roadmap: [
      {
        step: 'Step 1: How Models Work',
        detail: 'Grasp pattern prediction, context windows, and common limitations.',
      },
      {
        step: 'Step 2: Clear Prompting',
        detail: 'Specify role, goal, constraints, and examples for reliable drafts.',
      },
      {
        step: 'Step 3: Responsible Review',
        detail: 'Verify facts, spot bias, and keep original thinking front and center.',
      },
    ],
  },
  {
    id: 'skill-public-speaking',
    name: 'Confident Speaking & Storytelling',
    category: 'Communication and Public Speaking',
    difficulty: 'Beginner',
    duration: '2 hours',
    iconName: 'Mic',
    accentTone: 'blue',
    interestTags: ['Communication'],
    shortDescription:
      'Structure short talks that hold attention, manage pacing, and speak clearly without memorizing scripts.',
    introduction:
      'Speaking in front of a group is a skill anyone can build with small, low-pressure practice. Learn how to open with a vivid story, use natural pauses, and close with one memorable point.',
    activities: [
      'Record a 60-second audio note explaining your favorite hobby to a friend.',
      'Practice replacing filler words with calm one-second pauses.',
      'Summarize a complex topic using one relatable everyday analogy.',
    ],
    roadmap: [
      {
        step: 'Step 1: Story Arc',
        detail: 'Frame your talk around a simple opening, key idea, and closing takeaway.',
      },
      {
        step: 'Step 2: Voice & Pacing',
        detail: 'Practice steady breathing, vocal variety, and purposeful pauses.',
      },
      {
        step: 'Step 3: Live Delivery',
        detail: 'Share a one-minute talk with a peer or record a confident take.',
      },
    ],
  },
  {
    id: 'skill-entrepreneurship',
    name: 'Youth Project & Micro-Venture Lab',
    category: 'Entrepreneurship',
    difficulty: 'Intermediate',
    duration: '3.5 hours',
    iconName: 'Compass',
    accentTone: 'yellow',
    interestTags: ['Entrepreneurship', 'Problem-Solving'],
    shortDescription:
      'Turn an everyday observation into a tiny testable project by talking with real people first.',
    introduction:
      'Entrepreneurship is about spotting needs and testing helpful solutions quickly. In this track, you will define a real problem, interview three peers, and sketch a lightweight prototype.',
    activities: [
      'List five small frustrations you notice around your school or neighborhood.',
      'Ask three people open-ended questions without pitching your idea yet.',
      'Create a one-page value map showing who benefits and how to start small.',
    ],
    roadmap: [
      {
        step: 'Step 1: Problem Discovery',
        detail: 'Spot a specific, solvable need through short conversations.',
      },
      {
        step: 'Step 2: Simple Prototype',
        detail: 'Sketch the smallest useful version someone can try this week.',
      },
      {
        step: 'Step 3: Feedback Loop',
        detail: 'Share your prototype, listen closely, and refine one detail.',
      },
    ],
  },
  {
    id: 'skill-problem-solving',
    name: 'Creative Problem-Solving & Design Thinking',
    category: 'Creative Problem-Solving',
    difficulty: 'Intermediate',
    duration: '3 hours',
    iconName: 'Lightbulb',
    accentTone: 'green',
    interestTags: ['Problem-Solving', 'Design'],
    shortDescription:
      'Break open-ended challenges into clear steps using brainstorming, rapid sketching, and testing.',
    introduction:
      'When a problem feels too big, structured creativity helps you move forward. Practice reframing questions, generating many rough ideas quickly, and testing the strongest concept.',
    activities: [
      'Rewrite a broad complaint into three "How might we..." opportunity questions.',
      'Run a 5-minute crazy-eights sketch sprint to push past your first idea.',
      'Build a paper or cardboard mockup of a neighborhood improvement.',
    ],
    roadmap: [
      {
        step: 'Step 1: Reframe',
        detail: 'Define root causes and ask sharper opportunity questions.',
      },
      {
        step: 'Step 2: Diverge & Select',
        detail: 'Generate ten raw ideas before choosing the most practical one.',
      },
      {
        step: 'Step 3: Test & Iterate',
        detail: 'Try your concept in the real world and document what changed.',
      },
    ],
  },
];
