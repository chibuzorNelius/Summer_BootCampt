# Summer Bootcamp

Summer Bootcamp is a lightweight, responsive React + JavaScript web application where young learners can explore creative and technical skills, work through self-guided challenges, browse sample mentor profiles, and track their progress on a personal dashboard.

## Features

- **Landing Page (`Home`)**: Overview of the camp, featured learning paths, active challenges, sample mentors, and quick entry into the platform.
- **Explore Skills (`Explore`)**: Seven skill tracks (Graphic Design, Content Creation, Web Development, Artificial Intelligence, Communication and Public Speaking, Entrepreneurship, Creative Problem-Solving) with search, category tabs, difficulty filtering, and detail modals containing suggested activities and a mini learning roadmap.
- **Challenges Hub (`Challenges`)**: Six self-guided creative challenges with category/status filtering, objective and completion criteria checklists, and local status tracking (`Available`, `In Progress`, `Completed`).
- **Mentorship Discovery (`Mentorship`)**: Fictional sample mentor profiles across design, software development, content creation, and communication with local demo mentorship requests.
- **Personal Dashboard (`Dashboard`)**: Displays the camper's name, selected interests, derived progress stats, current activities, interest-matched suggestions, and recently completed challenges.
- **About (`About`)**: Explains the mission of Summer Bootcamp and how local browser storage works in demo mode.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Run unit tests for pure logic and storage sanitization:

```bash
npx --yes tsx --test src/utils/campLogic.test.js
```

Build the production static bundle:

```bash
npm run build
```

## Demo Authentication & Limitations

- **LocalStorage Only**: Joining the camp creates a demo profile stored exclusively in the browser's `localStorage` (`summer_bootcamp_demo_state_v1`).
- **Not Real Authentication**: There are no passwords, user accounts, server APIs, or encryption. `localStorage` is intended solely for lightweight assignment demo persistence and must not be used for sensitive data.
- **Fictional Mentorship**: Mentor profiles and mentorship requests are local UI demonstrations only; no real mentors are contacted and no appointments are booked.
