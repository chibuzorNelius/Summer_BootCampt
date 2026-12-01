export const CHALLENGE_CATEGORIES = [
  'All',
  'Graphic Design',
  'Content Creation',
  'Web Development',
  'Communication',
  'Community Impact',
];

export const CHALLENGES = [
  {
    id: 'challenge-event-poster',
    title: 'Design a Poster for a Fictional Event',
    category: 'Graphic Design',
    difficulty: 'Beginner',
    estimatedTime: '45 mins',
    relatedSkillId: 'skill-graphic-design',
    interestTags: ['Design'],
    shortDescription:
      'Create an eye-catching flyer for an imaginary neighborhood outdoor movie night or art market.',
    objective:
      'Practice visual hierarchy, clear typography, and balanced summer colors so key event details are readable in three seconds.',
    instructions: [
      'Pick a fun fictional event such as "Rooftop Astronomy Night" or "Saturday Park Zine Fair."',
      'Include the event title, date, time, location, and one short welcoming sentence.',
      'Choose two complementary fonts and at most three colors on a clean light background.',
      'Arrange the layout so the title is unmistakably the focal point.',
    ],
    criteria: [
      'Event name, date, time, and location are all easy to spot at a glance.',
      'Margins and breathing room keep text from touching the edges.',
      'Color contrast makes every line comfortable to read.',
    ],
  },
  {
    id: 'challenge-video-concept',
    title: 'Create a 30-Second Educational Video Concept',
    category: 'Content Creation',
    difficulty: 'Beginner',
    estimatedTime: '40 mins',
    relatedSkillId: 'skill-content-creation',
    interestTags: ['Content Creation'],
    shortDescription:
      'Script and storyboard a crisp half-minute explainer teaching one surprising everyday fact.',
    objective:
      'Learn how to open with an engaging hook and match visual scenes to concise spoken narration.',
    instructions: [
      'Choose one specific topic you enjoy (for example, why leaves change color or how CSS Grid works).',
      'Write a 60–75 word script with a clear hook, explanation, and closing thought.',
      'Sketch or outline 4 visual frames showing what appears on screen during each line.',
      'Read your script aloud with a timer to confirm it fits comfortably inside 30 seconds.',
    ],
    criteria: [
      'Opening line immediately sets up a curious question or visual surprise.',
      'Spoken script clocks in between 25 and 32 seconds at a natural pace.',
      'Every scene has a clear visual idea—not just talking to the camera.',
    ],
  },
  {
    id: 'challenge-portfolio-page',
    title: 'Build a Simple Personal Portfolio Webpage',
    category: 'Web Development',
    difficulty: 'Intermediate',
    estimatedTime: '90 mins',
    relatedSkillId: 'skill-web-dev',
    interestTags: ['Coding'],
    shortDescription:
      'Code a clean single-page site introducing yourself, three favorite projects, and a contact link.',
    objective:
      'Combine semantic HTML and responsive CSS to publish a tidy showcase that looks great on mobile and desktop.',
    instructions: [
      'Create an index.html and styles.css file in your preferred editor.',
      'Add a header with your name, a short bio section, and a 3-card project showcase.',
      'Style the project cards with CSS Grid so they stack on phones and sit side-by-side on desktop.',
      'Check heading contrast and verify links work cleanly with keyboard Tab navigation.',
    ],
    criteria: [
      'Uses semantic landmarks (<header>, <main>, <section>, <footer>).',
      'Adapts smoothly between 375px mobile and 1200px desktop widths with no horizontal overflow.',
      'Includes at least three project cards with clear titles and descriptions.',
    ],
  },
  {
    id: 'challenge-coding-problem',
    title: 'Solve a Beginner Coding Problem',
    category: 'Web Development',
    difficulty: 'Beginner',
    estimatedTime: '30 mins',
    relatedSkillId: 'skill-ai-literacy',
    interestTags: ['Coding', 'Problem-Solving'],
    shortDescription:
      'Write a small JavaScript function that tallies summer reading minutes and reports the weekly streak.',
    objective:
      'Strengthen core problem-solving skills by breaking a real-world data task into loops, conditionals, and edge cases.',
    instructions: [
      'Given an array of daily reading minutes like [20, 0, 35, 15, 40, 25, 10], calculate the total minutes.',
      'Count how many days met a goal of at least 15 minutes.',
      'Handle an empty array safely by returning 0 total minutes and 0 goal days.',
      'Test your function with three different sample arrays and inspect the output.',
    ],
    criteria: [
      'Function returns the accurate sum and goal-day count for sample inputs.',
      'Handles empty arrays or zero values without throwing errors.',
      'Code uses clear, descriptive variable names.',
    ],
  },
  {
    id: 'challenge-one-min-speech',
    title: 'Deliver a One-Minute Speech on an Interesting Topic',
    category: 'Communication',
    difficulty: 'Beginner',
    estimatedTime: '25 mins',
    relatedSkillId: 'skill-public-speaking',
    interestTags: ['Communication'],
    shortDescription:
      'Prepare and deliver a 60-second mini-talk about a book, invention, or place that inspires you.',
    objective:
      'Build comfort organizing your thoughts quickly and speaking with steady pacing and clear presence.',
    instructions: [
      'Pick a subject you genuinely care about—no slides required.',
      'Jot down three bullet points on an index card: Opening Hook, Core Story, Closing Takeaway.',
      'Practice speaking aloud twice, focusing on pausing for a breath between points.',
      'Deliver the talk to a family member, friend, or voice memo app.',
    ],
    criteria: [
      'Talk stays close to 60 seconds without rushing through the ending.',
      'Includes a clear opening hook and a distinct closing sentence.',
      'Relies on 3 brief bullet notes rather than reading word-for-word.',
    ],
  },
  {
    id: 'challenge-community-solution',
    title: 'Develop a Simple Solution to a Local Community Problem',
    category: 'Community Impact',
    difficulty: 'Intermediate',
    estimatedTime: '60 mins',
    relatedSkillId: 'skill-problem-solving',
    interestTags: ['Entrepreneurship', 'Problem-Solving'],
    shortDescription:
      'Identify one everyday friction in your neighborhood or school and sketch a practical, low-cost fix.',
    objective:
      'Apply human-centered design thinking to turn a local observation into an actionable community proposal.',
    instructions: [
      'Pick one local need—such as clearer park recycling signs, a peer homework swap, or shaded bike parking.',
      'Write down who experiences this problem and what makes it frustrating today.',
      'Brainstorm five possible approaches, then pick the simplest one you could test this month.',
      'Create a one-page summary with your idea, required materials, and first testing step.',
    ],
    criteria: [
      'Clearly defines a real local problem and the people affected.',
      'Proposes a concrete, realistic first step rather than an abstract wish.',
      'Explains how you would measure whether the solution actually helped.',
    ],
  },
];
