// ======================================================
// 1. CONSTANTS & DATA
// ======================================================

// The key name used to save our jobs inside the browser's localStorage
const STORAGE_KEY = "jobTracker.jobs";

// Starting data. This is only used the very first time (when nothing is saved yet).
// status can be: "none" | "interview" | "rejected"
const defaultJobs = [
  {
    id: 1,
    companyName: "Mobile First Corp",
    position: "React Native Developer",
    location: "Remote",
    type: "Full-time",
    salary: "$130,000 - $175,000",
    description:
      "Build cross-platform mobile apps for a fintech product used by over two million people.",
    status: "none",
  },
  {
    id: 2,
    companyName: "WebFlow Agency",
    position: "Web Designer & Developer",
    location: "Los Angeles, CA",
    type: "Part-time",
    salary: "$80,000 - $120,000",
    description:
      "Turn client briefs into fast, accessible marketing websites using modern front-end tools.",
    status: "none",
  },
  {
    id: 3,
    companyName: "DataViz Solutions",
    position: "Data Visualization Specialist",
    location: "Boston, MA",
    type: "Full-time",
    salary: "$125,000 - $165,000",
    description:
      "Design dashboards that help hospital teams understand patient flow and staffing needs.",
    status: "none",
  },
  {
    id: 4,
    companyName: "CloudFirst Inc",
    position: "Backend Developer",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$140,000 - $190,000",
    description:
      "Own the APIs and databases behind a cloud storage platform serving small businesses.",
    status: "none",
  },
  {
    id: 5,
    companyName: "Innovation Labs",
    position: "UI/UX Engineer",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$110,000 - $150,000",
    description:
      "Bridge design and code by building a shared component library for three product teams.",
    status: "none",
  },
  {
    id: 6,
    companyName: "MegaCorp Solutions",
    position: "JavaScript Developer",
    location: "New York, NY",
    type: "Full-time",
    salary: "$120,000 - $160,000",
    description:
      "Maintain and improve an internal logistics tool used by warehouse staff every day.",
    status: "none",
  },
  {
    id: 7,
    companyName: "StartupXYZ",
    position: "Full Stack Engineer",
    location: "Remote",
    type: "Full-time",
    salary: "$100,000 - $140,000",
    description:
      "Join a five-person team shipping new features every week for an online learning platform.",
    status: "none",
  },
  {
    id: 8,
    companyName: "TechCorp Industries",
    position: "Senior Frontend Developer",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$130,000 - $175,000",
    description:
      "Lead the front end of a design tool and mentor two junior developers on the team.",
    status: "none",
  },
  {
    id: 9,
    companyName: "GreenGrid Energy",
    position: "IoT Software Engineer",
    location: "Denver, CO",
    type: "Full-time",
    salary: "$115,000 - $155,000",
    description:
      "Write software that collects live data from solar panels and shows it to plant operators.",
    status: "none",
  },
  {
    id: 10,
    companyName: "PixelForge Studio",
    position: "Game UI Developer",
    location: "Montreal, Canada",
    type: "Contract",
    salary: "$70 - $95 per hour",
    description:
      "Create menus and in-game interfaces for a mobile puzzle game with a growing player base.",
    status: "none",
  },
  {
    id: 11,
    companyName: "SecureNet Systems",
    position: "Cybersecurity Analyst",
    location: "Washington, DC",
    type: "Full-time",
    salary: "$110,000 - $150,000",
    description:
      "Monitor company networks, investigate suspicious activity, and write clear incident reports.",
    status: "none",
  },
  {
    id: 12,
    companyName: "BrightPath Education",
    position: "Junior Web Developer",
    location: "Remote",
    type: "Full-time",
    salary: "$60,000 - $80,000",
    description:
      "Fix bugs and build small features for a school portal used by teachers and parents.",
    status: "none",
  },
  {
    id: 13,
    companyName: "HealthBridge Labs",
    position: "Python Developer",
    location: "Chicago, IL",
    type: "Full-time",
    salary: "$115,000 - $150,000",
    description:
      "Automate the processing of lab results so clinics can share them with patients faster.",
    status: "none",
  },
  {
    id: 14,
    companyName: "UrbanCart Marketplace",
    position: "E-commerce Developer",
    location: "Toronto, Canada",
    type: "Full-time",
    salary: "$95,000 - $130,000",
    description:
      "Improve checkout speed and product search for an online store with thousands of daily orders.",
    status: "none",
  },
  {
    id: 15,
    companyName: "Orbit Analytics",
    position: "Data Engineer",
    location: "Remote",
    type: "Full-time",
    salary: "$135,000 - $180,000",
    description:
      "Build pipelines that move sales data from many sources into one reliable warehouse.",
    status: "none",
  },
  {
    id: 16,
    companyName: "Craftly Design Co.",
    position: "Product Designer",
    location: "Portland, OR",
    type: "Part-time",
    salary: "$55,000 - $75,000",
    description:
      "Sketch, prototype, and test new features for a handmade-goods marketplace app.",
    status: "none",
  },
  {
    id: 17,
    companyName: "FinEdge Bank",
    position: "Java Developer",
    location: "Charlotte, NC",
    type: "Full-time",
    salary: "$120,000 - $165,000",
    description:
      "Maintain payment services and help move older systems to a modern microservice setup.",
    status: "none",
  },
  {
    id: 18,
    companyName: "Nimbus Travel",
    position: "Mobile App Tester",
    location: "Miami, FL",
    type: "Contract",
    salary: "$45 - $60 per hour",
    description:
      "Test the booking app on many devices and report issues before every new release.",
    status: "none",
  },
  {
    id: 19,
    companyName: "Atlas Robotics",
    position: "Embedded Systems Developer",
    location: "Pittsburgh, PA",
    type: "Full-time",
    salary: "$125,000 - $170,000",
    description:
      "Program the control software for warehouse robots that sort and move packages.",
    status: "none",
  },
  {
    id: 20,
    companyName: "Lumen Media Group",
    position: "Content Platform Developer",
    location: "Remote",
    type: "Full-time",
    salary: "$100,000 - $135,000",
    description:
      "Improve the publishing tools that editors use to schedule and update daily news stories.",
    status: "none",
  },
];

// The three tabs. "key" matches the job's status (except "all" which shows everything).
// emptyTitle / emptyText are shown when a tab has no jobs.
const categories = [
  {
    key: "all",
    label: "All",
    emptyTitle: "No jobs available",
    emptyText: "Jobs you add will show up here.",
  },
  {
    key: "interview",
    label: "Interview",
    emptyTitle: "No jobs available",
    emptyText: "Mark a job as Interview and it will show up here.",
  },
  {
    key: "rejected",
    label: "Rejected",
    emptyTitle: "No jobs available",
    emptyText: "Mark a job as Rejected and it will show up here.",
  },
];

// Text + colors for the small status badge on each card
const statusInfo = {
  none: { label: "Not Applied", badge: "bg-slate-100 text-slate-600" },
  interview: { label: "Interview", badge: "bg-emerald-100 text-emerald-700" },
  rejected: { label: "Rejected", badge: "bg-rose-100 text-rose-700" },
};

// Tailwind classes for the selected tab and the unselected tabs
const TAB_ACTIVE = "bg-blue-600 text-white";
const TAB_INACTIVE = "bg-white text-slate-600 hover:bg-slate-200";

// ======================================================
// 2. LOCAL STORAGE HELPERS
// ======================================================

// Read jobs from localStorage. If nothing is saved (or data is broken),
// fall back to a fresh copy of defaultJobs.
function loadJobs() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved); // text -> array
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) {
    console.error("Could not read saved jobs:", error);
  }
  return structuredClone(defaultJobs); // copy, so the original stays untouched
}

// Save the current jobs array into localStorage (array -> text)
function saveJobs() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  } catch (error) {
    console.error("Could not save jobs:", error);
  }
}

// ======================================================
// 3. STATE & DOM ELEMENTS
// ======================================================

// State = the data the page depends on
let jobs = loadJobs(); // all jobs (including their status)
let currentTab = "all"; // which tab is selected right now

// Containers where we put the tabs and the cards
const btnContainer = document.getElementById("btn-container");
const cardContainer = document.getElementById("card-container");

// Dashboard numbers
const totalCountEl = document.getElementById("total-count");
const interviewCountEl = document.getElementById("interview-count");
const rejectedCountEl = document.getElementById("rejected-count");

// "X jobs" label next to the "Available Jobs" heading
const availableCountEl = document.getElementById("available-count");

// ======================================================
// 4. RENDER FUNCTIONS (they only draw things on the page)
// ======================================================

// Draw the All / Interview / Rejected buttons.
// The selected tab gets the blue "active" style.
function renderTabs() {
  btnContainer.innerHTML = categories
    .map(
      (item) => `
        <button data-tab="${item.key}"
          class="px-5 py-2 rounded-lg text-sm font-semibold ${
            item.key === currentTab ? TAB_ACTIVE : TAB_INACTIVE
          }">
          ${item.label}
        </button>`,
    )
    .join("");
}

// Build the HTML for ONE job card
function createCard(job) {
  // Pick the badge for this job's status (fallback to "none" if unknown)
  const status = statusInfo[job.status] || statusInfo.none;

  // Interview button: filled green when selected, outlined when not
  const interviewClasses =
    job.status === "interview"
      ? "bg-emerald-600 text-white border-emerald-600"
      : "text-emerald-700 border-emerald-600 hover:bg-emerald-50";

  // Rejected button: filled red when selected, outlined when not
  const rejectedClasses =
    job.status === "rejected"
      ? "bg-rose-600 text-white border-rose-600"
      : "text-rose-700 border-rose-600 hover:bg-rose-50";

  // data-action tells us which button was clicked, data-id tells us which job
  return `
    <article class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow flex justify-between items-start gap-4">
      <!-- Left side: job details -->
      <div class="flex flex-col gap-3 text-left">
        <div>
          <h3 class="text-xl font-bold text-slate-900">${job.companyName}</h3>
          <p class="text-slate-500 font-medium">${job.position}</p>
        </div>

        <p class="text-sm text-slate-500 flex flex-wrap items-center gap-x-2">
          <span>${job.location}</span>
          <span>&bull;</span>
          <span>${job.type}</span>
          <span>&bull;</span>
          <span>${job.salary}</span>
        </p>

        <span class="self-start text-xs font-semibold px-3 py-1 rounded-md ${status.badge}">
          ${status.label}
        </span>

        <p class="text-sm text-slate-600 leading-relaxed">${job.description}</p>

        <div class="flex flex-wrap gap-3 pt-1">
          <button data-action="interview" data-id="${job.id}"
            class="px-5 py-2 rounded-lg border text-sm font-semibold ${interviewClasses}">
            Interview
          </button>
          <button data-action="rejected" data-id="${job.id}"
            class="px-5 py-2 rounded-lg border text-sm font-semibold ${rejectedClasses}">
            Rejected
          </button>
        </div>
      </div>

      <!-- Right side: delete button -->
      <button data-action="delete" data-id="${job.id}" aria-label="Delete job"
        class="shrink-0 w-10 h-10 rounded-full border border-slate-200 text-slate-400 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-colors">
        <i class="fa-regular fa-trash-can"></i>
      </button>
    </article>`;
}

// Message shown when the selected tab has no jobs
function createEmptyState() {
  const category = categories.find((c) => c.key === currentTab);
  return `
    <div class="bg-white rounded-2xl border border-slate-200 py-16 px-6 flex flex-col items-center text-center gap-2">
      <i class="fa-regular fa-file-lines text-5xl text-slate-300 mb-2"></i>
      <h3 class="text-xl font-bold text-slate-800">${category.emptyTitle}</h3>
      <p class="text-slate-500">${category.emptyText}</p>
    </div>`;
}

// Return only the jobs that belong to the selected tab
function getVisibleJobs() {
  return currentTab === "all"
    ? jobs
    : jobs.filter((job) => job.status === currentTab);
}

// Update the dashboard numbers and the "X jobs" label
function updateCounts(visibleCount) {
  const interviewCount = jobs.filter(
    (job) => job.status === "interview",
  ).length;
  const rejectedCount = jobs.filter((job) => job.status === "rejected").length;

  totalCountEl.textContent = jobs.length;
  interviewCountEl.textContent = interviewCount;
  rejectedCountEl.textContent = rejectedCount;

  // "All" tab -> "20 jobs", other tabs -> "2 of 20 jobs"
  availableCountEl.textContent =
    currentTab === "all"
      ? `${jobs.length} jobs`
      : `${visibleCount} of ${jobs.length} jobs`;
}

// Draw the cards (or the empty message) and refresh the counts
function renderJobs() {
  const visibleJobs = getVisibleJobs();

  cardContainer.innerHTML =
    visibleJobs.length === 0
      ? createEmptyState()
      : visibleJobs.map(createCard).join("");

  updateCounts(visibleJobs.length);
}

// Draw everything (tabs + cards)
function render() {
  renderTabs();
  renderJobs();
}

// ======================================================
// 5. ACTIONS (change data -> save -> redraw)
// ======================================================

// Set a job's status to "interview" or "rejected"
function setStatus(id, newStatus) {
  const job = jobs.find((j) => j.id === id);
  if (!job) return;

  // Clicking the same status again removes it (back to "Not Applied")
  job.status = job.status === newStatus ? "none" : newStatus;

  saveJobs(); // keep it after page refresh
  renderJobs(); // update the screen
}

// Remove a job completely
function deleteJob(id) {
  jobs = jobs.filter((job) => job.id !== id);

  saveJobs();
  renderJobs();
}

// ======================================================
// 6. EVENT LISTENERS (event delegation)
// ======================================================
// Instead of adding a listener to every button, we add ONE listener to the
// parent container and use e.target.closest() to find which button was clicked.
// This also works for buttons created later by JS.

// Tab clicks
btnContainer.addEventListener("click", (e) => {
  const tabBtn = e.target.closest("[data-tab]");
  if (!tabBtn) return; // click was not on a tab button

  currentTab = tabBtn.dataset.tab;
  render(); // redraw tabs (new active tab) and cards (new filter)
});

// Card button clicks (Interview / Rejected / Delete)
cardContainer.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return; // click was not on an action button

  const id = Number(btn.dataset.id); // data-* values are strings, so convert
  const { action } = btn.dataset;

  if (action === "delete") {
    deleteJob(id);
  } else {
    setStatus(id, action); // action is "interview" or "rejected"
  }
});

// ======================================================
// 7. START THE APP
// ======================================================
render();
