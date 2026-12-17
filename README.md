# Quest Readiness

A mobile-first web app that helps a learner in Kenya answer three questions about life after school:

1. How ready am I?
2. Where am I strong, and where can I grow?
3. What should I do next?

Built with Next.js, React, TypeScript and Tailwind CSS. All data is local JSON.

**Walkthrough video:** to be added (Loom, 3–5 minutes)

## Run it

You need Node.js 22.12 or newer.

```bash
git clone https://github.com/kenyansa/nova-2.git
cd nova-2
npm install
npm run dev
```

Open http://localhost:3000. There is nothing else to set up.

| Command                          | What it does                                                                      |
| -------------------------------- | --------------------------------------------------------------------------------- |
| `npm run check`                  | Formatting, lint, types and unit tests                                            |
| `npm run build` then `npm start` | Production build, with offline support                                            |
| `npm run test:e2e`               | Browser and accessibility tests. Run `npx playwright install chromium` once first |

## Screens

| Screen                            | What the learner gets                                                                 |
| --------------------------------- | ------------------------------------------------------------------------------------- |
| **Readiness** `/`                 | Overall score, what it means, the next step, an insight and the skill areas           |
| **Skill** `/skills/career-skills` | The topics behind a score, progress over three terms, and steps to grow               |
| **My plan** `/plan`               | Steps in order of usefulness, with instructions, a filter and a way to mark them done |
| **How it works** `/how-it-works`  | Where the score comes from and what it does not mean                                  |

The main interactions:

- **Order skills** by "Focus first" or "Strongest first". Rows slide, so it is clear what moved.
- **Open a skill** to see the topics behind its score.
- **Mark a step as done** and see an estimate of how it could move your readiness.

## Structure

```text
src/
  app/                  Routes. Pages load data and put features together
  components/
    ui/                 Generic pieces: meter, bar, tag, choice group
    layout/             Header, bottom navigation, page header
    pwa/                Service worker registration
  features/
    readiness/          Scores, bands, insight and skill views
      data/             Mock JSON
      services/         Reads and validates the JSON
      lib/              Pure logic, with tests beside it
      components/
    plan/               Steps, completion and the estimate (same layout, plus hooks/)
  lib/                  Shared helpers
  styles/               Design tokens
  test/                 Test setup and builders
e2e/                    Playwright tests
```

Data moves one way:

```text
JSON → service (validates with Zod) → lib (works out bands, insight, order) → page → components
```

Pages are Server Components and are built as static HTML. Only the parts that need interaction run in the browser. `plan` may import from `readiness`, but not the other way round, and ESLint enforces this.

## Data

### `features/readiness/data/readiness.json`

This is the learner's response from the imagined readiness service. Each check-in uses the same score shape as the brief, repeated per term so the app can show progress.

```json
{
  "learner": { "id": "learner_001", "firstName": "Amani", "lastName": "Kariuki", "grade": 11 },
  "checkIns": [
    {
      "term": "Term 3",
      "scores": { "academics": 80, "career_skills": 60, "life_skills": 70, "entrepreneurship": 50 }
    }
  ],
  "topicScores": { "cv_applications": 48, "interviews": 62 }
}
```

The last check-in is the current one. The sample is shortened; the file has three terms and twelve topics.

### `features/readiness/data/skills.json`

The name, description and topics of each skill area. It is the same for every learner.

### `features/plan/data/activities.json`

Steps a learner can take. Each one belongs to a skill and topic, and has a time, instructions and the `points` it might add to that skill.

### Worked out in the app, never stored

| Value                     | Rule                                                                             |
| ------------------------- | -------------------------------------------------------------------------------- |
| Overall score             | Average of the four skills, rounded                                              |
| Band                      | Starting out 0–39, Building 40–59, On track 60–79, Strong 80–100                 |
| Strongest and focus areas | Highest and lowest skill. None if all are equal                                  |
| Insight                   | Strong everywhere (all 80+), balanced (within 10 points), or strongest and focus |
| Step order                | Lowest skill first, then its lowest topic                                        |
| Estimate                  | Adds the points of finished steps to each skill, up to 100, and averages again   |

To try it, change the scores in `readiness.json`. The message, colours, order and recommendations all follow.

## Design

- **One meaning per colour.** Green is the strongest area, orange is the one to focus on and blue is the rest. Yellow marks the overall score and the main next step. Colour always comes with words.
- **The hexagon** from the Nova Pioneer logo is the shape of the score meter and skill badges.
- **Bars instead of a radar chart.** Lengths on one shared scale are easier to compare.
- **Encouraging words.** Low scores are areas to grow, and every score says what it means.
- **Accessibility.** Semantic HTML, keyboard support, visible focus, 44px touch targets and reduced motion. Every screen is checked with axe on phone and desktop sizes.

## Assumptions

- There is one learner, already signed in.
- Every skill counts equally. The brief does not give weights.
- The band limits and the points per step are placeholders for the Quest team to set.
- Scores change at term check-ins, not live.

## Trade-offs

| Choice                                           | Gain                                     | Cost                                            |
| ------------------------------------------------ | ---------------------------------------- | ----------------------------------------------- |
| Finished steps change an estimate, not the score | Honest, since the service owns the score | Progress feels less instant                     |
| Finished steps saved in `localStorage`           | Works with no backend                    | Stays on one device                             |
| No chart or state library                        | Smaller download                         | More work if charts become complex              |
| Simple rules for the insight                     | Predictable and easy to test             | Less personal than a real model                 |
| One font family, self-hosted                     | Less data, and no outside requests       | Less typographic contrast                       |
| Small handwritten service worker                 | Opens offline, with no extra dependency  | The page list in `public/sw.js` is kept by hand |

## Where it could go next

- **Real API:** replace the JSON imports in `get-readiness.ts` and `get-activities.ts` with `fetch`. Validation is already in place. Pages would become dynamic per learner and need loading states.
- **Accounts:** save finished steps on the server, so they follow the learner between devices.
- **AI Success Coach:** open a conversation from a step, with the skill and topic as context.
- **Goals:** compare scores with what a chosen course or career needs.
- **Kiswahili:** move the text into message files.
- **Scale:** virtualise or page the plan if there are hundreds of steps.
