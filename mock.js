export const mock = {
  readiness: 82,
  hrv: [78,80,76,81,83,79,85,88,84,86,89,87,90,92],
  sleepHours: [6.5,7.2,6.8,7.9,8.1,7.4,7.0],
  trainingLoad: [32,40,28,50,64,45,35],
  strain: 12.4,
  recovery: 86,
  sessionsThisWeek: 4,
  adherenceStreak: 9,
  plannedSession: {
    date: "Today",
    blocks: [
      { name: "Warm-up", items: ["Bike 5 min @ easy", "World's greatest stretch", "Ankles – calf raises"] },
      { name: "Strength", items: ["Back Squat 4x6 @ RPE 7, Tempo 3030", "RDL 4x6 @ Tempo 4010 (Eccentric_Focus)", "DB Split Squat 3x8/side"] },
      { name: "Energy", items: ["Bike 6x45s @ hard / 90s easy"] },
      { name: "Cool-down", items: ["Box breathing 3 min", "Walking 5–10 min"] }
    ]
  },
  candidates: [
    { name: "Back Squat", pattern: "Squat", options: ["Isotonic","Eccentric","Isometric"], defaultContraction: "Isotonic" },
    { name: "RDL", pattern: "Hinge", options: ["Isotonic","Eccentric","Isometric"], defaultContraction: "Isotonic" },
    { name: "Front Plank", pattern: "Core", options: ["Isometric","Isotonic"], defaultContraction: "Isometric" },
    { name: "Box Jump", pattern: "Jump", options: ["Plyometric"], defaultContraction: "Plyometric" }
  ]
}
