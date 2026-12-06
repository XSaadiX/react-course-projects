// Extra round of advanced questions on Parts 3–5 of the course.
const advanced = [
  {
    question: "What does the key prop change when it changes on the same component?",
    options: ["Only the props", "React remounts it and resets its state", "Nothing, keys are only for lists", "It re-runs effects without remounting"],
    correctOption: 1,
    points: 20,
  },
  {
    question: "Where should code that responds to a button click usually go?",
    options: ["In a useEffect", "In the event handler", "In a useMemo", "In the render body"],
    correctOption: 1,
    points: 10,
  },
  {
    question: "React Query is mainly for managing which kind of state?",
    options: ["Form state", "UI state like open/closed", "Remote (server) state", "URL state"],
    correctOption: 2,
    points: 20,
  },
  {
    question: "In the Next.js App Router, components are … by default.",
    options: ["Client Components", "Server Components", "Class Components", "Static HTML only"],
    correctOption: 1,
    points: 20,
  },
  {
    question: "What does hydration do?",
    options: ["Fetches data on the server", "Attaches React's event handlers to server-rendered HTML", "Compresses images", "Caches API responses"],
    correctOption: 1,
    points: 30,
  },
  {
    question: "Which hook shows a pending state inside a form's submit button using a Server Action?",
    options: ["useTransition", "useOptimistic", "useFormStatus", "useDeferredValue"],
    correctOption: 2,
    points: 30,
  },
  {
    question: "What is the compound component pattern built on in the course?",
    options: ["Redux slices", "Context plus child components attached to a parent", "Higher-order components only", "Portals only"],
    correctOption: 1,
    points: 20,
  },
];
export default advanced;
