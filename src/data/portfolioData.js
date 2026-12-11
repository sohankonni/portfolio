/**
 * Centralized Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Edit any personal details, links, editable placeholders, or skill proficiency
 * levels here without touching component code.
 */

import profileImage from '../assets/profile.jpg';

export const profileData = {
  name: 'KONNI SOHAN BABU',
  shortMark: 'KSB',
  headline: 'Aspiring Data Scientist | Machine Learning Enthusiast | Python Developer',
  animatedInterests: [
    'Machine Learning & Predictive Modeling',
    'Exploratory Data Analysis & Insights',
    'Interactive Power BI Dashboards',
    'Full-Stack Python & Flask Web Apps',
    'Clustering & Unsupervised Data Mining',
  ],
  intro:
    'I am a passionate Computer Science and Data Science student interested in transforming data into meaningful insights and building intelligent solutions using technology.',
  degree: 'B.Tech – Computer Science and Engineering',
  specialization: 'Data Science',
  college: 'Anil Neerukonda Institute of Technology & Sciences (ANITS)',
  location: 'Visakhapatnam, Andhra Pradesh, India',
  careerGoal: 'Aspiring Data Scientist / Machine Learning Engineer / Python Developer',
  cvUrl: '/Sohan_Konni_CV.pdf',
  cvFilename: 'Sohan_Konni_CV.pdf',
  profileImage,
  contact: {
    email: 'sohankonni@gmail.com',
    github: 'https://github.com/sohankonni',
    githubHandle: 'github.com/sohankonni',
    linkedin: '', // EDITABLE PLACEHOLDER: Add your LinkedIn URL here
    linkedinPlaceholder: 'linkedin.com/in/your-linkedin-profile (Editable)',
    location: 'Visakhapatnam, Andhra Pradesh, India',
  },
};

export const aboutData = {
  paragraphs: [
    'I am a Computer Science and Engineering (Data Science) undergraduate at Anil Neerukonda Institute of Technology & Sciences (ANITS), driven by a deep curiosity for Data Science, Artificial Intelligence, Machine Learning, and Python programming.',
    'From preprocessing raw sensor datasets and training predictive classification models to designing interactive Power BI dashboards and Flask web applications, I focus on turning complex datasets into clear, actionable solutions.',
    'I genuinely enjoy learning emerging technologies, solving real-world engineering problems, and building practical end-to-end projects that bridge analytical modeling with intuitive user experiences.',
  ],
  highlights: [
    {
      label: 'Degree & Stream',
      value: 'B.Tech CSE (Data Science)',
    },
    {
      label: 'Institution',
      value: 'ANITS, Visakhapatnam',
    },
    {
      label: 'Core Focus',
      value: 'ML, Data Analytics & Python',
    },
    {
      label: 'Mindset',
      value: 'Continuous Learner & Builder',
    },
  ],
};

export const educationData = [
  {
    id: 'anits-btech',
    degree: 'B.Tech – Computer Science and Engineering (Data Science)',
    institution: 'Anil Neerukonda Institute of Technology & Sciences (ANITS)',
    location: 'Visakhapatnam, Andhra Pradesh, India',
    period: '2024 – 2028',
    status: 'Pursuing',
    highlights: [
      'Specializing in Data Science, Machine Learning, Data Mining, and Statistical Analysis.',
      'Building practical full-stack ML solutions, clustering analyses, and interactive BI dashboards.',
      'Active participant in technical hackathons including Luminex 2k26 (SPIRIT 2K26) and Samyuktha Hackathon.',
    ],
  },
  {
    id: 'narayana-mpc',
    degree: 'Intermediate (MPC)',
    institution: 'Narayana Jr College',
    location: 'Visakhapatnam, Andhra Pradesh, India',
    period: 'Completed 2024',
    status: 'Completed',
    highlights: [
      'Mathematics, Physics, and Chemistry (MPC) foundation supporting quantitative reasoning and algorithmic thinking.',
    ],
  },
];

/**
 * Technical Skills
 * ----------------
 * Proficiency ratings are NOT invented.
 * Set `level` (0-100) and `levelLabel` whenever you want to display custom proficiency levels.
 */
export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    accent: 'from-violet-600 to-purple-500',
    skills: [
      { id: 'python', name: 'Python', level: null, levelLabel: 'Editable Level' },
      { id: 'r', name: 'R', level: null, levelLabel: 'Editable Level' },
      { id: 'sql', name: 'SQL', level: null, levelLabel: 'Editable Level' },
    ],
  },
  {
    id: 'ds-ml',
    title: 'Data Science & Machine Learning',
    accent: 'from-indigo-500 to-cyan-500',
    skills: [
      { id: 'numpy', name: 'NumPy', level: null, levelLabel: 'Editable Level' },
      { id: 'pandas', name: 'Pandas', level: null, levelLabel: 'Editable Level' },
      { id: 'matplotlib', name: 'Matplotlib', level: null, levelLabel: 'Editable Level' },
      { id: 'seaborn', name: 'Seaborn', level: null, levelLabel: 'Editable Level' },
      { id: 'scikit-learn', name: 'Scikit-learn', level: null, levelLabel: 'Editable Level' },
      { id: 'tensorflow', name: 'TensorFlow', level: null, levelLabel: 'Editable Level' },
      { id: 'machine-learning', name: 'Machine Learning', level: null, levelLabel: 'Editable Level' },
    ],
  },
  {
    id: 'visualization',
    title: 'Data Visualization',
    accent: 'from-cyan-500 to-teal-400',
    skills: [
      { id: 'power-bi-viz', name: 'Power BI', level: null, levelLabel: 'Editable Level' },
      { id: 'data-analysis', name: 'Data Analysis', level: null, levelLabel: 'Editable Level' },
      { id: 'data-visualization', name: 'Data Visualization', level: null, levelLabel: 'Editable Level' },
      { id: 'excel', name: 'Excel', level: null, levelLabel: 'Editable Level' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    accent: 'from-indigo-500 to-violet-500',
    skills: [
      { id: 'html', name: 'HTML', level: null, levelLabel: 'Editable Level' },
      { id: 'css', name: 'CSS', level: null, levelLabel: 'Editable Level' },
      { id: 'javascript', name: 'JavaScript', level: null, levelLabel: 'Editable Level' },
      { id: 'flask', name: 'Flask', level: null, levelLabel: 'Editable Level' },
      { id: 'streamlit', name: 'Streamlit', level: null, levelLabel: 'Editable Level' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    accent: 'from-fuchsia-500 to-violet-600',
    skills: [
      { id: 'jupyter', name: 'Jupyter Notebook', level: null, levelLabel: 'Editable Level' },
      { id: 'vscode', name: 'VS Code', level: null, levelLabel: 'Editable Level' },
      { id: 'git-github', name: 'Git and GitHub', level: null, levelLabel: 'Editable Level' },
      { id: 'weka', name: 'WEKA', level: null, levelLabel: 'Editable Level' },
      { id: 'power-bi-tool', name: 'Power BI', level: null, levelLabel: 'Editable Level' },
    ],
  },
];

export const internshipData = [
  {
    id: 'ibm-pearl',
    role: 'AI & ML Intern',
    organization: 'IBM Internship (IBM ICE with Q2D – PEARL Program)',
    duration: '2 Months (May – Jul 2026)',
    projectTitle: 'Industrial Equipment Failure & Maintenance Profiler – Predictive Decision Support System',
    description:
      'Developed a predictive maintenance solution using the AI4I 2020 Predictive Maintenance Dataset. The project uses machine sensor information such as temperature, rotational speed, torque, and tool wear to predict potential equipment failures using machine learning techniques.',
    deliverables: [
      'Engineered an end-to-end Random Forest classification pipeline on industrial sensor telemetry.',
      'Built a Flask-based web interface supporting single-machine predictions, visual diagnostics, and maintenance recommendations.',
      'Integrated prediction history tracking and batch CSV risk evaluation to support early failure detection.',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Random Forest',
      'Flask',
      'HTML',
      'CSS',
    ],
  },
];

export const projectsData = [
  {
    id: 'industrial-equipment-profiler',
    title: 'Industrial Equipment Failure & Maintenance Profiler',
    category: 'Machine Learning',
    tagline: 'Predictive Decision Support System for Industrial Sensors',
    summary:
      'Machine learning-based predictive maintenance system that analyzes industrial sensor data to detect equipment failure risks early and deliver actionable maintenance recommendations.',
    highlights: [
      'Developed a machine learning-based predictive maintenance system using the AI4I 2020 Predictive Maintenance Dataset.',
      'Analyzes industrial sensor data including temperature, rotational speed, torque, and tool wear to predict equipment failures.',
      'Uses Random Forest classification for reliable multi-feature failure risk prediction.',
      'Developed a Flask-based web application with dashboard, prediction, analysis, maintenance recommendations, and prediction history.',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Random Forest', 'Flask', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/sohankonni',
    repoHint: 'Update with direct repository URL when published',
    visualType: 'predictive',
  },
  {
    id: 'smart-city-traffic',
    title: 'Smart City Traffic Management Using DBSCAN and K-Means',
    category: 'Data Mining',
    tagline: 'Unsupervised Urban Congestion Pattern Discovery',
    summary:
      'Applied clustering and data mining workflows to uncover urban traffic congestion hotspots and group recurring mobility conditions across multi-attribute traffic datasets.',
    highlights: [
      'Analyzed traffic data (including the Bangalore Traffic Dataset of 8,936 records and 16 attributes) to identify congestion patterns.',
      'Applied K-Means clustering and DBSCAN clustering techniques to segment traffic behavior and isolate density-based hotspots.',
      'Identified distinct traffic patterns and grouped similar traffic conditions after preprocessing, feature selection, and normalization.',
      'Worked with traffic volume, average speed, travel time index, road capacity utilization, and congestion-related attributes.',
    ],
    technologies: ['Python', 'Data Mining', 'WEKA', 'K-Means', 'DBSCAN'],
    githubUrl: 'https://github.com/sohankonni',
    repoHint: 'Update with direct repository URL when published',
    visualType: 'clustering',
  },
  {
    id: 'student-academic-dashboard',
    title: 'Student Academic Performance Dashboard',
    category: 'Data Visualization',
    tagline: 'Interactive Power BI Analytics & KPI Reporting',
    summary:
      'Interactive Power BI analytics suite built to transform raw academic records into clear visual insights across attendance, marks, pass rates, and department trends.',
    highlights: [
      'Developed an interactive Power BI dashboard to analyze student academic performance.',
      'Visualized average marks, attendance, pass percentage, and department-wise performance metrics.',
      'Used dynamic slicers, cross-filters, Power Query transformations, and DAX measures for interactive drill-down analysis.',
    ],
    technologies: ['Power BI', 'Excel', 'Power Query', 'DAX', 'Data Visualization'],
    githubUrl: 'https://github.com/sohankonni',
    repoHint: 'Update with direct repository URL when published',
    visualType: 'dashboard',
  },
];

export const certificationsData = {
  items: [
    {
      id: 'nptel-wildlife',
      title: 'NPTEL – Wildlife Ecology',
      issuer: 'NPTEL',
      date: 'Jul – Oct 2026',
      credentialDetail: 'Score: 91%',
      certificateUrl: '',
      isPlaceholderLink: true,
      type: 'Certification',
    },
    {
      id: 'vac-oops-cpp',
      title: 'Value Added Course – OOPs through C++',
      issuer: 'Academic Value Added Program',
      date: 'Apr 2026',
      credentialDetail: 'Passed with 95%',
      certificateUrl: '',
      isPlaceholderLink: true,
      type: 'Course',
    },
    {
      id: 'datacamp-r',
      title: 'DataCamp Certificate – R Language',
      issuer: 'DataCamp',
      date: 'Completed',
      credentialDetail: 'R Programming & Data Analysis',
      certificateUrl: '',
      isPlaceholderLink: true,
      type: 'Certification',
    },
    {
      id: 'editable-cert-slot',
      title: '[Certification / Workshop Name Placeholder]',
      issuer: '[Issuing Organization Placeholder]',
      date: '[Completion Date]',
      credentialDetail: 'Editable placeholder slot for upcoming credentials',
      certificateUrl: '',
      isPlaceholderLink: true,
      isTemplateSlot: true,
      type: 'Editable Slot',
    },
  ],
  events: [
    {
      id: 'luminex-2k26',
      title: 'Luminex 2k26: Data Science & ML Hackathon',
      organizer: 'SPIRIT 2K26 National Tech Fest, ANITS',
    },
    {
      id: 'samyuktha-hackathon',
      title: 'Samyuktha Hackathon',
      organizer: 'Technical Hackathon Participation',
    },
  ],
};
