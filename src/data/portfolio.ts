export type ProjectCategory = 'all' | 'fullstack' | 'geospatial' | 'python-sql';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  period: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  tech: string[];
  diagramType: 'map-grid' | 'radius-rings' | 'route-line';
  highlights: string[];
  metaPill: string;
}

export interface AchievementItem {
  badge: string;
  metric: string;
  title: string;
  subtitle: string;
  detail: string;
  highlight?: boolean;
}

export interface SkillGroup {
  label: string;
  code: string;
  items: string[];
}

export const PROFILE = {
  name: 'Musayeb Hossain Usama',
  shortName: 'Usama',
  initials: 'MU',
  role: 'Information & Communication Engineering Student · Full-Stack & Applied ML',
  headline: 'Building full-stack systems, geospatial tools, and calibrated ML models.',
  summary:
    'B.Sc. student in Information and Communication Engineering at Bangladesh University of Professionals (CGPA 3.94). Focused on reliable web engineering, algorithmic problem solving, and explainable remote-sensing machine learning.',
  location: 'Dhaka, Bangladesh',
  email: 'mhusama15@gmail.com',
  phone: '+8801601781225',
  phoneHref: 'tel:+8801601781225',
  linkedin: {
    url: 'https://www.linkedin.com/in/usama-170586285',
    display: 'linkedin.com/in/usama-170586285',
  },
  github: {
    url: 'https://github.com/mhusama',
    display: 'github.com/mhusama',
  },
  education: {
    institution: 'Bangladesh University of Professionals',
    location: 'Dhaka, Bangladesh',
    degree: 'Bachelor of Science in Information and Communication Engineering',
    cgpa: '3.94',
    period: 'July 2023 – Expected July 2027',
  },
} as const;

export const HERO_METRICS = [
  { label: 'CGPA', value: '3.94', sub: 'B.Sc. ICE · BUP' },
  { label: 'CSE Fest \'26', value: '1st', sub: 'Intra-Uni CP' },
  { label: 'Problems Solved', value: '500+', sub: 'CF Max 1232 (Pupil)' },
  { label: 'Full-Stack Projects', value: '3', sub: 'MERN · Flask · SQL' },
] as const;

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack MERN' },
  { id: 'geospatial', label: 'Geospatial' },
  { id: 'python-sql', label: 'Python & SQL' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'trashtrack-city',
    index: '01',
    title: 'TrashTrack City',
    tagline: 'Municipal waste-reporting platform with OpenStreetMap pinpointing, RBAC workflows, and Selenium E2E tests.',
    period: 'May 2026 – Nov. 2026',
    categories: ['fullstack', 'geospatial'],
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'OpenStreetMap', 'Selenium'],
    diagramType: 'map-grid',
    metaPill: 'RBAC · E2E Tested',
    highlights: [
      'Engineered a full-stack municipal waste-reporting web app integrating OpenStreetMap for pinpointing illegal trash dumps with geolocation accuracy, photo uploads, and real-time complaint status tracking.',
      'Implemented role-based access control (RBAC) across three distinct workflows (citizens, admins, and cleaning crews) to streamline ticket assignment, cleanup verification, and feedback loops.',
      'Built a responsive, mobile-friendly UI and validated end-to-end user flows (reporting, authentication, and status updates) through automated testing suites using Selenium WebDriver.',
    ],
  },
  {
    id: 'locallens',
    index: '02',
    title: 'LocalLens',
    tagline: 'Hyperlocal commerce discovery platform powered by MongoDB 2dsphere geospatial indexing and Atlas sync.',
    period: 'April 2026 – May 2026',
    categories: ['fullstack', 'geospatial'],
    tech: ['MongoDB (2dsphere)', 'Express.js', 'React', 'Node.js'],
    diagramType: 'radius-rings',
    metaPill: '2dsphere Indexing',
    highlights: [
      'Built a full-stack hyperlocal commerce discovery platform connecting nearby shoppers and vendors, enabling side-by-side product and price comparisons across local stores.',
      'Implemented MongoDB 2dsphere geospatial indexing to calculate real-time distances and perform radius-based store queries, optimizing location-aware search results.',
      'Designed RESTful APIs with Express.js and Mongoose backed by MongoDB Atlas to handle dynamic vendor inventories, coordinate mapping, and automated local-to-cloud database synchronization.',
    ],
  },
  {
    id: 'railway-management-system',
    index: '03',
    title: 'Railway Management System',
    tagline: 'Full-stack railway reservation, scheduling, and admin dashboard built with Flask and normalized SQL.',
    period: 'June 2025 – Aug. 2025',
    categories: ['python-sql'],
    tech: ['Python', 'Flask', 'SQL', 'HTML', 'CSS'],
    diagramType: 'route-line',
    metaPill: 'Normalized Schema',
    highlights: [
      'Developed a full-stack railway reservation and scheduling web application using Python Flask and SQL, enabling passengers to search routes, check real-time seat availability, and book or cancel tickets.',
      'Designed a normalized relational database schema to manage trains, stations, route schedules, passenger records, and booking transactions with referential integrity.',
      'Built server-side authentication and role-based admin dashboards to manage train timetables, ticket pricing, and booking histories alongside a clean, responsive HTML/CSS frontend.',
    ],
  },
];

export const PUBLICATION = {
  title: 'AI-Based Riverbank Erosion Prediction along the Jamuna River Corridor',
  status: 'Under Review',
  districts: ['Kurigram', 'Gaibandha', 'Jamalpur', 'Sirajganj'],
  summary:
    'Modeled multi-year riverbank erosion along the Jamuna River corridor using satellite remote sensing and meteorological time-series data, combining gradient-boosted trees with probabilistic calibration and interpretable feature attributions.',
  pipeline: [
    '10 m Sentinel-2 imagery (2017–2025)',
    'Otsu MNDWI water masks',
    'CHIRPS rainfall data',
    'LightGBM + Bayes prior-odds calibration',
    'SHAP explainability',
  ],
  metrics: {
    rocAuc: '0.8532',
    eceReduction: '95.6%',
    eceBefore: 0.2453,
    eceAfter: 0.0109,
    pixels: '20.19M',
  },
  bullets: [
    'Modeled riverbank erosion across four districts (Kurigram, Gaibandha, Jamalpur, and Sirajganj) using 10 m Sentinel-2 imagery (2017–2025), Otsu MNDWI water masks, and CHIRPS rainfall data.',
    'Achieved 0.8532 ROC-AUC with LightGBM and reduced Expected Calibration Error by 95.6% (0.2453 to 0.0109) via Bayes prior-odds calibration across 20.19M dry-land pixels, with SHAP explainability.',
  ],
} as const;

export const COMPETITIVE_PROGRAMMING = {
  focus: 'C++, Algorithms & Data Structures',
  achievements: [
    {
      badge: 'Champion',
      metric: '1st Place',
      title: 'BUP CSE Fest 2026',
      subtitle: 'Intra-University Competitive Programming Segment',
      detail: 'Placed first among university teams solving timed algorithmic and data-structure problems.',
      highlight: true,
    },
    {
      badge: 'Regional Finalist',
      metric: '161st Place',
      title: 'ICPC Asia Dhaka Regional Onsite Contest 2026',
      subtitle: 'Team: BUP One Last Stand',
      detail: 'Competed onsite at the Asia Dhaka Regional against top collegiate programming teams.',
    },
    {
      badge: 'Problem Solving',
      metric: '500+ Solved',
      title: 'Codeforces, VJudge & Beecrowd',
      subtitle: 'Max Rating: 1232 (Pupil) on Codeforces',
      detail: 'Consistent practice across graph theory, dynamic programming, greedy algorithms, and math.',
    },
  ] satisfies AchievementItem[],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Languages',
    code: 'LANG',
    items: ['C', 'C++', 'Python', 'Java', 'JavaScript', 'SQL', 'HTML/CSS', 'MATLAB'],
  },
  {
    label: 'Web Frameworks & Libraries',
    code: 'WEB',
    items: ['React', 'Node.js', 'Express.js', 'Flask', 'Tailwind CSS', 'Vite'],
  },
  {
    label: 'Databases & Tools',
    code: 'TOOLS',
    items: ['MongoDB', 'MySQL', 'Git', 'GitHub', 'Selenium WebDriver', 'OpenStreetMap', 'VS Code'],
  },
  {
    label: 'Data Science & ML',
    code: 'ML',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-Learn', 'LightGBM', 'XGBoost', 'CatBoost', 'SHAP'],
  },
];
