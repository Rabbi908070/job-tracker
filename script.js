let jobs = [
  { id: 1, companyName: 'Mobile First Corp', position: 'React Native Developer', location: 'Remote', type: 'Full-time', salary: '$130,000 - $175,000', description: 'Build cross-platform mobile apps for a fintech product used by over two million people.', status: 'none' },
  { id: 2, companyName: 'WebFlow Agency', position: 'Web Designer & Developer', location: 'Los Angeles, CA', type: 'Part-time', salary: '$80,000 - $120,000', description: 'Turn client briefs into fast, accessible marketing websites using modern front-end tools.', status: 'none' },
  { id: 3, companyName: 'DataViz Solutions', position: 'Data Visualization Specialist', location: 'Boston, MA', type: 'Full-time', salary: '$125,000 - $165,000', description: 'Design dashboards that help hospital teams understand patient flow and staffing needs.', status: 'none' },
  { id: 4, companyName: 'CloudFirst Inc', position: 'Backend Developer', location: 'Seattle, WA', type: 'Full-time', salary: '$140,000 - $190,000', description: 'Own the APIs and databases behind a cloud storage platform serving small businesses.', status: 'none' },
  { id: 5, companyName: 'Innovation Labs', position: 'UI/UX Engineer', location: 'Austin, TX', type: 'Full-time', salary: '$110,000 - $150,000', description: 'Bridge design and code by building a shared component library for three product teams.', status: 'none' },
  { id: 6, companyName: 'MegaCorp Solutions', position: 'JavaScript Developer', location: 'New York, NY', type: 'Full-time', salary: '$120,000 - $160,000', description: 'Maintain and improve an internal logistics tool used by warehouse staff every day.', status: 'none' },
  { id: 7, companyName: 'StartupXYZ', position: 'Full Stack Engineer', location: 'Remote', type: 'Full-time', salary: '$100,000 - $140,000', description: 'Join a five-person team shipping new features every week for an online learning platform.', status: 'none' },
  { id: 8, companyName: 'TechCorp Industries', position: 'Senior Frontend Developer', location: 'San Francisco, CA', type: 'Full-time', salary: '$130,000 - $175,000', description: 'Lead the front end of a design tool and mentor two junior developers on the team.', status: 'none' },
  { id: 9, companyName: 'GreenGrid Energy', position: 'IoT Software Engineer', location: 'Denver, CO', type: 'Full-time', salary: '$115,000 - $155,000', description: 'Write software that collects live data from solar panels and shows it to plant operators.', status: 'none' },
  { id: 10, companyName: 'PixelForge Studio', position: 'Game UI Developer', location: 'Montreal, Canada', type: 'Contract', salary: '$70 - $95 per hour', description: 'Create menus and in-game interfaces for a mobile puzzle game with a growing player base.', status: 'none' },
  { id: 11, companyName: 'SecureNet Systems', position: 'Cybersecurity Analyst', location: 'Washington, DC', type: 'Full-time', salary: '$110,000 - $150,000', description: 'Monitor company networks, investigate suspicious activity, and write clear incident reports.', status: 'none' },
  { id: 12, companyName: 'BrightPath Education', position: 'Junior Web Developer', location: 'Remote', type: 'Full-time', salary: '$60,000 - $80,000', description: 'Fix bugs and build small features for a school portal used by teachers and parents.', status: 'none' },
  { id: 13, companyName: 'HealthBridge Labs', position: 'Python Developer', location: 'Chicago, IL', type: 'Full-time', salary: '$115,000 - $150,000', description: 'Automate the processing of lab results so clinics can share them with patients faster.', status: 'none' },
  { id: 14, companyName: 'UrbanCart Marketplace', position: 'E-commerce Developer', location: 'Toronto, Canada', type: 'Full-time', salary: '$95,000 - $130,000', description: 'Improve checkout speed and product search for an online store with thousands of daily orders.', status: 'none' },
  { id: 15, companyName: 'Orbit Analytics', position: 'Data Engineer', location: 'Remote', type: 'Full-time', salary: '$135,000 - $180,000', description: 'Build pipelines that move sales data from many sources into one reliable warehouse.', status: 'none' },
  { id: 16, companyName: 'Craftly Design Co.', position: 'Product Designer', location: 'Portland, OR', type: 'Part-time', salary: '$55,000 - $75,000', description: 'Sketch, prototype, and test new features for a handmade-goods marketplace app.', status: 'none' },
  { id: 17, companyName: 'FinEdge Bank', position: 'Java Developer', location: 'Charlotte, NC', type: 'Full-time', salary: '$120,000 - $165,000', description: 'Maintain payment services and help move older systems to a modern microservice setup.', status: 'none' },
  { id: 18, companyName: 'Nimbus Travel', position: 'Mobile App Tester', location: 'Miami, FL', type: 'Contract', salary: '$45 - $60 per hour', description: 'Test the booking app on many devices and report issues before every new release.', status: 'none' },
  { id: 19, companyName: 'Atlas Robotics', position: 'Embedded Systems Developer', location: 'Pittsburgh, PA', type: 'Full-time', salary: '$125,000 - $170,000', description: 'Program the control software for warehouse robots that sort and move packages.', status: 'none' },
  { id: 20, companyName: 'Lumen Media Group', position: 'Content Platform Developer', location: 'Remote', type: 'Full-time', salary: '$100,000 - $135,000', description: 'Improve the publishing tools that editors use to schedule and update daily news stories.', status: 'none' }
];

const categories = [
  { key: 'all',       label: 'All',       emptyTitle: 'No jobs available',  emptyText: 'Jobs you add will show up here.' },
  { key: 'interview', label: 'Interview', emptyTitle: 'No jobs available',  emptyText: 'Mark a job as Interview and it will show up here.' },
  { key: 'rejected',  label: 'Rejected',  emptyTitle: 'No jobs available',  emptyText: 'Mark a job as Rejected and it will show up here.' }
];

const btnContainer = document.getElementById('btn-container');

for (const item of categories) {
  const div = document.createElement('div');
  div.innerHTML = `
    <button data-tab="${item.key}"
      class="tab-btn px-5 py-2 rounded-lg text-sm font-semibold bg-white text-slate-600 hover:bg-slate-200">
      ${item.label}
    </button>
  `;
  btnContainer.appendChild(div);
}

const cardContainer = document.getElementById('card-container');
for(const item of jobs){
  const div = document.createElement('div');
  div.innerHTML = `
  <article class="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow flex justify-between items-start gap-4">

  <!-- বাঁ পাশ: সব content -->
  <div class="flex flex-col gap-3 text-left">
    <div>
      <h3 class="text-xl font-bold text-slate-900">Mobile First Corp</h3>
      <p class="text-slate-500 font-medium">React Native Developer</p>
    </div>

    <p class="text-sm text-slate-500 flex flex-wrap items-center gap-x-2">
      <span>Remote</span>
      <span>&bull;</span>
      <span>Full-time</span>
      <span>&bull;</span>
      <span>$130,000 - $175,000</span>
    </p>

    <span class="self-start text-xs font-semibold px-3 py-1 rounded-md bg-slate-100 text-slate-600">
      Not Applied
    </span>

    <p class="text-sm text-slate-600 leading-relaxed">
      Build cross-platform mobile apps for a fintech product used by over two million people.
    </p>

    <div class="flex flex-wrap gap-3 pt-1">
      <button class="px-5 py-2 rounded-lg border-2 border-emerald-600 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
        Interview
      </button>
      <button class="px-5 py-2 rounded-lg border-2 border-rose-600 text-sm font-semibold text-rose-700 hover:bg-rose-50">
        Rejected
      </button>
    </div>
  </div>

  <!-- ডান পাশ: delete আইকন -->
  <button aria-label="Delete job"
    class="shrink-0 w-10 h-10 rounded-full border border-slate-200 text-slate-400 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-colors">
    <i class="fa-regular fa-trash-can"></i>
  </button>
</article>
  
  `
  cardContainer.appendChild(div);
}