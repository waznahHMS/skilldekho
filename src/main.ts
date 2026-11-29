import { animate, stagger } from "motion";
import "./style.css";
import { DATA, type Skill } from "./data";

let currentMajor = DATA[0];
let selectedSkillIndex = -1;

const app = document.getElementById("app")!;

function skillCard(s: Skill, isMarket: boolean, index = 0): string {
  return `
    <div
      class="skill-card ${isMarket ? "market cursor-pointer" : ""} flex items-center justify-between p-3 rounded-xl bg-neutral-800/40 border border-neutral-700/50 transition-all"
      data-index="${index}"
      style="border-color: rgb(64 64 64 / 0.5); background: rgb(38 38 38 / 0.4); border-radius: 0.75rem;"
    >
      <div>
        <div class="font-medium">${s.name}</div>
        <div class="text-xs text-neutral-500 mt-0.5">Demand ${s.demand}%</div>
      </div>
      <div style="width:4rem;height:0.375rem;border-radius:9999px;background:#404040;overflow:hidden;flex-shrink:0;">
        <div style="height:100%;width:${s.demand}%;background:#9be15d;"></div>
      </div>
    </div>
  `;
}

function render() {
  app.innerHTML = `
    <div class="w-full max-w-5xl mx-auto px-6 py-6">
      <header class="mb-12">
        <h1 class="text-4xl font-bold tracking-tight" style="font-size:clamp(2rem,5vw,3.75rem);line-height:1.1;">
          Your degree is a currency.<br/>
          <span style="color:#9be15d;">Learn what the market is buying.</span>
        </h1>
        <p class="mt-4 text-neutral-400 max-w-xl" style="color:#a3a3a3;font-size:1rem;line-height:1.6;">
          Select your major. See the gap. Exchange your skills.
        </p>
      </header>

      <div class="flex flex-wrap gap-3 mb-10" id="majorPicker">
        ${DATA.map(
          (m, i) => `
          <button
            data-index="${i}"
            class="major-btn ${i === 0 ? "active" : ""}"
            style="padding:0.5rem 1rem;border-radius:9999px;border:1px solid #404040;font-size:0.875rem;cursor:pointer;font-family:inherit;transition:all .15s;"
          >
            ${m.name}
          </button>
        `
        ).join("")}
      </div>

      <div class="grid grid-cols-1 gap-6" style="display:grid;gap:1.5rem;" id="cardsGrid">
        <section
          style="background:rgb(23 23 23 / 0.6);border:1px solid #262626;border-radius:1rem;padding:1.5rem;"
        >
          <h2 class="text-xs uppercase tracking-widest text-neutral-500 mb-6" style="color:#737373;font-size:0.75rem;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:1.5rem;">
            You have
          </h2>
          <div id="currentSkills" class="space-y-3"></div>
        </section>

        <section
          style="position:relative;overflow:hidden;background:rgb(23 23 23 / 0.6);border:1px solid #262626;border-radius:1rem;padding:1.5rem;"
        >
          <h2 class="text-xs uppercase tracking-widest text-neutral-500 mb-6" style="color:#737373;font-size:0.75rem;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:1.5rem;">
            Market wants
          </h2>
          <div id="marketSkills" class="space-y-3"></div>
          <div id="pulse" style="position:absolute;inset:0;pointer-events:none;opacity:0;background:rgb(155 225 93 / 0.1);"></div>
        </section>
      </div>

      <div
        class="mt-10 flex items-center justify-between"
        style="margin-top:2.5rem;display:flex;align-items:center;justify-content:space-between;gap:1rem;background:rgb(23 23 23 / 0.8);border:1px solid #262626;border-radius:1rem;padding:1.5rem;flex-wrap:wrap;"
      >
        <div>
          <div style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.1em;color:#737373;margin-bottom:0.25rem;">
            Employability Score
          </div>
          <div id="score" style="font-size:3rem;font-weight:700;font-variant-numeric:tabular-nums;line-height:1;">
            --
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.1em;color:#737373;margin-bottom:0.25rem;">
            Potential Salary Lift
          </div>
          <div id="lift" style="font-size:1.875rem;font-weight:600;color:#9be15d;font-variant-numeric:tabular-nums;">
            --
          </div>
        </div>
      </div>
    </div>
  `;

  // Responsive grid on desktop
  const grid = document.getElementById("cardsGrid")!;
  if (window.innerWidth >= 768) {
    grid.style.gridTemplateColumns = "1fr 1fr";
  }
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      grid.style.gridTemplateColumns = "1fr 1fr";
    } else {
      grid.style.gridTemplateColumns = "1fr";
    }
  });

  document.querySelectorAll(".major-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number((btn as HTMLElement).dataset.index);
      currentMajor = DATA[idx];
      selectedSkillIndex = -1;
      document
        .querySelectorAll(".major-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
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
    { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0)"] },
    {
      delay: stagger(0.06),
      duration: 0.5,
      easing: [0.22, 1, 0.36, 1],
    }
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

function pulse() {
  const el = document.getElementById("pulse");
  if (!el) return;
  animate(el, { opacity: [0, 0.9, 0] }, { duration: 0.6, easing: "ease-out" });
}

function animateScore() {
  const base =
    currentMajor.currentSkills.reduce((a, s) => a + s.demand, 0) /
    currentMajor.currentSkills.length;
  const bonus =
    selectedSkillIndex >= 0
      ? currentMajor.marketSkills[selectedSkillIndex].demand * 0.2
      : 0;
  const finalScore = Math.min(100, Math.round(base + bonus));
  const lift =
    selectedSkillIndex >= 0
      ? currentMajor.marketSkills[selectedSkillIndex].salaryLift
      : 0;

  animateNumber("score", finalScore, "%");
  animateNumber("lift", lift, "%");
}

function animateNumber(id: string, target: number, suffix = "") {
  const el = document.getElementById(id);
  if (!el) return;
  const obj = { val: 0 };
  const current = Number(el.textContent?.replace(/\D/g, "") || 0);
  obj.val = current;
  animate(obj, { val: target }, {
    duration: 0.8,
    easing: [0.22, 1, 0.36, 1],
    onUpdate: () => {
      el.textContent = Math.round(obj.val) + suffix;
    },
  });
}

render();
