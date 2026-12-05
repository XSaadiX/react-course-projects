# Saadi's React Projects

17 projects from Jonas Schmedtmann's [Ultimate React Course](https://www.udemy.com/course/the-ultimate-react-course/), rebuilt and personalized by **Saadi Shamallakh**. 14 of them run live on GitHub Pages.

**Portfolio:** https://xsaadix.github.io/react-course-projects/

[![Portfolio preview](docs/preview.png)](https://xsaadix.github.io/react-course-projects/)

## Live demos

| App | Course part | What it shows | Live | Source |
| --- | --- | --- | --- | --- |
| Saadi's Pizza Co. | 1 | Components, props, JSX, lists | [Open](https://xsaadix.github.io/react-course-projects/pizza-menu/) | [apps/pizza-menu](apps/pizza-menu) |
| Roadmap Steps | 1 | useState, events, children | [Open](https://xsaadix.github.io/react-course-projects/steps/) | [apps/steps](apps/steps) |
| Far Away trip packer | 1 | Controlled forms, lifting state | [Open](https://xsaadix.github.io/react-course-projects/far-away/) | [apps/far-away](apps/far-away) |
| Eat-'N-Split | 1 | State management practice | [Open](https://xsaadix.github.io/react-course-projects/eat-n-split/) | [apps/eat-n-split](apps/eat-n-split) |
| React Challenges | 1–2 | Seven small exercises | [Open](https://xsaadix.github.io/react-course-projects/challenges/) | [apps/challenges](apps/challenges) |
| usePopcorn | 2 | useEffect, custom hooks, refs | [Open](https://xsaadix.github.io/react-course-projects/usepopcorn/) | [apps/usepopcorn](apps/usepopcorn) |
| Classy Weather | 2 | Class components | [Open](https://xsaadix.github.io/react-course-projects/classy-weather/) | [apps/classy-weather](apps/classy-weather) |
| The React Quiz | 3 | useReducer, Context | [Open](https://xsaadix.github.io/react-course-projects/react-quiz/) | [apps/react-quiz](apps/react-quiz) |
| WorldWise | 3 | React Router, Context + reducer, Leaflet | [Open](https://xsaadix.github.io/react-course-projects/worldwise/) | [apps/worldwise](apps/worldwise) |
| Atomic Blog | 3 | Context performance, memoization | [Open](https://xsaadix.github.io/react-course-projects/atomic-blog/) | [apps/atomic-blog](apps/atomic-blog) |
| Workout Timer | 3 | Performance, effect closures | [Open](https://xsaadix.github.io/react-course-projects/workout-timer/) | [apps/workout-timer](apps/workout-timer) |
| React-Redux Bank | 3 | Redux, Redux Toolkit, thunks | [Open](https://xsaadix.github.io/react-course-projects/redux-bank/) | [apps/redux-bank](apps/redux-bank) |
| Fast React Pizza Co. | 4 | Router loaders/actions, RTK, Tailwind | [Open](https://xsaadix.github.io/react-course-projects/fast-react-pizza/) | [apps/fast-react-pizza](apps/fast-react-pizza) |
| The Wild Oasis | 4 | React Query, Styled Components, compound components, auth, charts | [Open](https://xsaadix.github.io/react-course-projects/the-wild-oasis/) | [apps/the-wild-oasis](apps/the-wild-oasis) |

The three Next.js projects from Part 5 (manual SSR, The Wild Oasis website, the Pages Router project) need a Node server, so they aren't part of this static site.

## How they run without a server

Where the course used a back end (Supabase, OMDb, json-server, weather and FX APIs), each app ships built-in data and stores changes in the browser's localStorage. The Wild Oasis has a full in-browser database seeded from the course data, with a demo login filled in.

Each app's `index.html` carries Open Graph and Twitter Card tags, plus a 1200×630 `preview.png`, so a shared link shows a preview card.

## Build

```bash
npm install
npm run build              # builds every app into docs/<app>/
npm run build -- worldwise # build one app
cd apps/worldwise && npx vite   # dev server for one app
```

GitHub Pages serves the `docs/` folder from the `main` branch.

## Credit

The projects, designs and sample data are from Jonas Schmedtmann's course ([course materials](https://github.com/jonasschmedtmann/ultimate-react-course)). The rebuilds, offline back ends and added features are by Saadi Shamallakh · [GitHub](https://github.com/XSaadiX) · [LinkedIn](https://www.linkedin.com/in/saadi-shamallakh/)
