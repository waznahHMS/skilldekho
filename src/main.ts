
import { animate, stagger } from "motion";
import "./style.css";

type Skill = { name: string; demand: number; salaryLift: number };
type Major = { name: string; currentSkills: Skill[]; marketSkills: Skill[] };

const DATA: Major[] = [
  {
    name: "Computer Science",
    currentSkills: [
      { name: "Java", demand: 42, salaryLift: 8 },
      { name: "Data Structures", demand: 61, salaryLift: 12 },
      { name: "SQL", demand: 55, salaryLift: 10 },
    ],
    marketSkills: [
      { name: "React / Next.js", demand: 92, salaryLift: 35 },
      { name: "Cloud (AWS/GCP)", demand: 88, salaryLift: 40 },
      { name: "System Design", demand: 85, salaryLift: 45 },
    ],
  },
  {
    name: "Business Administration",
    currentSkills: [
      { name: "Excel", demand: 50, salaryLift: 6 },
      { name: "Report Writing", demand: 45, salaryLift: 5 },
    ],
    marketSkills: [
      { name: "Data Analysis (SQL + BI)", demand: 90, salaryLift: 38 },
      { name: "Digital Marketing", demand: 82, salaryLift: 22 },
      { name: "Freelance Management", demand: 78, salaryLift: 30 },
    ],
  },
  // ... add more majors
];

let currentMajor = DATA[0];
let selectedSkillIndex = -1;

const app = document.getElementById("app")!;

function render() {
  app.innerHTML = `
    <div class="w-full max-w-5xl">
      <header class="mb-12">
        <h1 class="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1]">
          Your degree is a currency.<br/>
          <span class="text-[#9BE15D]">Learn what the market is buying.</span>
        </h1>
        <p class="mt-4 text-neutral-400 max-w-xl">
          Select your major. See the gap. Exchange your skills.
        </p>
      </header>

      <div class="flex flex-wrap gap-3 mb-10" id="majorPicker">
        ${DATA.map((m, i) => `
          <button data-index="${i}" class="major-btn px-4 py-2 rounded-full border border-neutral-700 text-sm hover:border-[#9BE15D] transition-colors">
            ${m.name}
          </button>
        `).join("")}
      </div>

      <div class="grid md:grid-cols-2 gap-6">
        <section class="bg-neutral-900/60 rounded-2xl p-6 border border-neutral-800">
          <h2 class="text-xs uppercase tracking-widest text-neutral-500 mb-6">You have</h2>
          <div id="currentSkills" class="space-y-3"></div>
        </section>

        <section class="bg-neutral-900/60 rounded-2xl p-6 border border-neutral-800 relative overflow-hidden">
          <h2 class="text-xs uppercase tracking-widest text-neutral-500 mb-6">Market wants</h2>
          <div id="marketSkills" class="space-y-3"></div>
          <div id="pulse" class="absolute inset-0 pointer-events-none opacity-0 bg-[#9BE15D]/10"></div>
        </section>
      </div>

      <div class="mt-10 flex items-center justify-between bg-neutral-900/80 rounded-2xl p-6 border border-neutral-800">
        <div>
          <div class="text-xs uppercase tracking-widest text-neutral-500 mb-1">Employability Score</div>
          <div id="score" class="text-5xl font-bold tabular-nums">--</div>
        </div>
        <div class="text-right">
          <div class="text-xs uppercase tracking-widest text-neutral-500 mb-1">Potential Salary Lift</div>
          <div id="lift" class="text-3xl font-semibold text-[#9BE15D] tabular-nums">--</div>
        </div>
      </div>
    </div>
  `;

  document.querySelectorAll(".major-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number((btn as HTMLElement).dataset.index);
      currentMajor = DATA[idx];
      selectedSkillIndex = -1;
      renderSkills();
      animateScore();
    });
  });

  renderSkills();
  animateScore();
}

function renderSkills() {
  const currentEl = document.getElementById("currentSkills")!;
  const marketEl = document.getElementById("marketSkills")!;

  currentEl.innerHTML = currentMajor.currentSkills
    .map((s) => skillCard(s, false))
    .join("");
  marketEl.innerHTML = currentMajor.marketSkills
    .map((s, i) => skillCard(s, true, i))
    .join("");

  // Stagger-in animation
  animate(
    ".skill-card",
    { opacity: [0, 1], y: [12, 0] },
    { delay: stagger(0.06), duration: 0.5, easing: [0.22, 1, 0.36, 1] }
  );

  // Click to "exchange"
  document.querySelectorAll(".skill-card.market").forEach((card) => {
    card.addEventListener("click", () => {
      const idx = Number((card as HTMLElement).dataset.index);
      selectedSkillIndex = idx;
      pulse();
      animateScore();
    });
  });
}

function skillCard(s: Skill, isMarket: boolean, index = 0) {
  return `
    <div class="skill-card ${isMarket ? "market cursor-pointer" : ""} flex items-center justify-between p-3 rounded-xl bg-neutral-800/40 border border-neutral-700/50 hover:border-[#9BE15D]/60 transition-all"
         data-index="${index}">
      <div>
        <div class="font-medium">${s.name}</div>
        <div class="text-xs text-neutral-500 mt-0.5">Demand ${s.demand}%</div>
      </div>
      <div class="w-16 h-1.5 rounded-full bg-neutral-700 overflow-hidden">
        <div class="h-full bg-[#9BE15D]" style="width:${s.demand}%"></div>
      </div>
    </div>
  `;
}

function pulse() {
  const el = document.getElementById("pulse")!;
  animate(el, { opacity: [0, 1, 0] }, { duration: 0.6, easing: "ease-out" });
}

function animateScore() {
  const base = currentMajor.currentSkills.reduce((a, s) => a + s.demand, 0) / currentMajor.currentSkills.length;
  const bonus = selectedSkillIndex >= 0 ? currentMajor.marketSkills[selectedSkillIndex].demand * 0.2 : 0;
  const finalScore = Math.min(100, Math.round(base + bonus));
  const lift = selectedSkillIndex >= 0 ? currentMajor.marketSkills[selectedSkillIndex].salaryLift : 0;

  animateNumber("score", finalScore, "%");
  animateNumber("lift", lift, "%");
}

function animateNumber(id: string, target: number, suffix = "") {
  const el = document.getElementById(id)!;
  const obj = { val: 0 };
  const current = Number(el.textContent?.replace(/\D/g, "") || 0);
  animate(obj, { val: target }, {
    duration: 0.8,
    easing: [0.22, 1, 0.36, 1],
    onUpdate: () => {
      el.textContent = Math.round(obj.val) + suffix;
    },
  });
}

render();
