// ============================================================================
// SPEC SHEET / PRIYEN PAREKH / v3.0
// Source of truth — all rendered content lives here.
// ============================================================================

export const profile = {
  name: 'Priyen Parekh',
  firstName: 'PRIYEN',
  lastName: 'PAREKH',
  designation: 'ML / AI ENGINEER',
  rolesTyping: [
    'build llm systems',
    'train vision models',
    'engineer ai agents',
    'ship research-grade work',
  ],
  location: 'Dallas, Texas',
  locationCode: 'DAL-TX',
  email: 'thepriyen@outlook.com',
  phone: '+1 (945) 358-1415',
  linkedin: 'https://linkedin.com/in/priyen-parekh-smu',
  github: 'https://github.com/priyen-parekh',
  resumeUrl: '/Priyen_Parekh_Resume.pdf',

  tagline: 'Designing systems for language, vision, and action.',

  summary:
    'I design and build intelligent systems \u2014 large language models, computer vision pipelines, and autonomous agents.',
  summary2:
    'Background: data analytics. Current focus: shipping LLMs that are scalable, evaluable, and honest about what they don\u2019t know.',
  summary3:
    'Recent work: citation verification for legal LLMs (ICECET\u201926), a multimodal personality model aligning text and psycholinguistic features, an elephant-call denoiser exploiting harmonic structure, and a rainwater harvesting prospect engine ranking 1,100+ data centers. Different domains, same instinct: build systems that decide with care.',
  summary4:
    'Currently: M.S. Computer Science, Southern Methodist University \u2014 class of December 2026.',

  interests: [
    'Building LLMs',
    'Computer Vision',
    'AI Agents',
    'Long-distance Running',
    'Hackathons',
    'Travel',
    'Swimming',
  ],

  spec: {
    role: 'ML / AI ENGINEER',
    cohort: '2024 — 2026',
    domain: 'LLM · CV · AGENTS',
    languages: 'EN · HI · GU',
    timezone: 'CST · UTC−06',
    status: 'AVAILABLE',
    version: '3.0.0',
  },
}

// ----------------------------------------------------------------------------
export const education = [
  {
    code: 'EDU.001',
    school: 'Southern Methodist University',
    college: 'Bobby B. Lyle School of Engineering',
    location: 'Dallas, TX',
    degree: 'M.S. Computer Science',
    period: '2024 — 2026',
    gpa: '3.5',
    status: 'IN PROGRESS',
    coursework: [
      'Artificial Intelligence',
      'Machine Learning & Neural Networks',
      'Natural Language Processing',
      'Data Mining',
      'Algorithm Engineering',
    ],
  },
  {
    code: 'EDU.002',
    school: 'Gujarat Technological University',
    college: 'New L.J. Institute of Engineering and Technology',
    location: 'Ahmedabad, India',
    degree: 'B.E. Computer Science',
    period: '2020 — 2024',
    gpa: '3.8',
    status: 'COMPLETE',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Systems',
      'Cloud Computing',
      'Distributed Systems',
      'AI in Healthcare',
      'Deep Learning',
    ],
  },
]

// ----------------------------------------------------------------------------
export const skillGroups = [
  {
    code: 'STACK.LANG',
    label: 'Languages & Cloud',
    items: ['Python', 'SQL', 'R', 'GCP', 'Docker'],
  },
  {
    code: 'STACK.ML',
    label: 'ML / DL Libraries',
    items: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy'],
  },
  {
    code: 'STACK.NLP',
    label: 'NLP & LLMs',
    items: ['Transformers', 'LLMs', 'RAG', 'Prompt Engineering'],
  },
  {
    code: 'STACK.CORE',
    label: 'Machine Learning',
    items: [
      'Regression',
      'Decision Trees',
      'Random Forests',
      'K-Means',
      'PCA',
      'Model Eval',
    ],
  },
  {
    code: 'STACK.VIZ',
    label: 'Data & Visualization',
    items: ['EDA', 'Matplotlib', 'Seaborn', 'Tableau', 'Power BI'],
  },
  {
    code: 'STACK.DB',
    label: 'Databases',
    items: ['MySQL', 'PostgreSQL'],
  },
  {
    code: 'STACK.STAT',
    label: 'Statistics',
    items: ['Probability', 'Hypothesis Testing', 'A/B Testing', 'Linear Algebra'],
  },
]

export const softSkills = [
  'Analytical Thinking',
  'Research Mindset',
  'Problem Solving',
  'Technical Communication',
  'Data Storytelling',
  'Team Collaboration',
]

// ----------------------------------------------------------------------------
export const research = [
  {
    code: 'PAPER.001',
    title: 'L3CV — LLM-Based Legal Citation Verification',
    venue: 'ICECET \u201926',
    period: '2025 — 2026',
    status: 'PRESENTED',
    description:
      'End-to-end legal citation verification and summarization system integrating deterministic Bluebook validation, retrieval-grounded database resolution, and ensemble LLM reasoning to reduce hallucinated citations in long-form legal text.',
    contributions: [
      'Designed a heuristic scoring function for citation disambiguation across ambiguous case references.',
      'Implemented multi-model ensemble aggregation to suppress hallucinated citations.',
      'Built retrieval-augmented pipelines cross-checking generated claims against authoritative case law.',
      'Evaluated with precision, recall, and factual-consistency metrics under human-in-the-loop validation.',
    ],
    tags: ['LLM', 'RAG', 'Evaluation', 'Legal NLP'],
    paperUrl: null,
  },
  {
    code: 'PAPER.002',
    title: 'Multimodal LLM for Psychological Trait Prediction',
    venue: 'SMU — Academic Research',
    period: '2026 — Present',
    status: 'ACTIVE',
    description:
      'Multimodal personality prediction system using CLS embeddings, LIWC/NRC psycholinguistic features, and vision encoders. Contrastive learning and Triplet Loss align representations across modalities; multi-task heads predict Big Five traits and cluster personality profiles.',
    contributions: [
      'Architected dual-encoder contrastive pipeline aligning text embeddings with psycholinguistic feature vectors.',
      'Iterated on Triplet Loss formulations to recover from collapsed embedding manifolds.',
      'Built multi-task heads for Big Five trait regression and unsupervised personality clustering.',
    ],
    tags: ['Contrastive Learning', 'Multimodal', 'Psycholinguistics', 'Vision'],
    paperUrl: null,
  },
]

// ----------------------------------------------------------------------------
export const projects = [
  {
    code: 'BUILD.001',
    title: 'RUMBLR',
    subtitle: 'Elephant Call Denoising & Classification',
    classification: 'AUDIO ML',
    status: 'SHIPPED',
    featured: true,
    description:
      'End-to-end bioacoustics pipeline that rescues elephant recordings contaminated by mechanical noise — denoising, classifying call type, mapping emotional state, and translating calls to plain English.',
    highlights: [
      '5-stage harmonic-aware denoiser exploiting integer-multiple harmonic structure (Wiener + spectral subtraction + harmonic masking).',
      '92.2% CV accuracy via XGBoost + Random Forest ensemble on 147 hand-crafted acoustic features.',
      'Russell-circumplex emotion mapping with Gemini-narrated, ElevenLabs-spoken analysis at 0.41 ms inference.',
    ],
    metrics: [
      { value: '92.2%', label: 'CV ACC' },
      { value: '0.41ms', label: 'INFER' },
      { value: '5', label: 'STAGES' },
    ],
    tech: ['Python', 'librosa', 'XGBoost', 'Flask', 'Gemini', 'ElevenLabs'],
  },
  {
    code: 'BUILD.002',
    title: 'HYDRO HEARD',
    subtitle: 'Rainwater Harvesting Prospect Engine',
    classification: 'CLIMATE TECH',
    status: 'SHIPPED',
    featured: true,
    description:
      'Automated water prospect engine that identifies high-value rainwater harvesting opportunities across 1,103+ U.S. commercial data centers using the DOE FEMP-certified formula and a four-dimension scoring model.',
    highlights: [
      'FEMP-certified harvest calculations across 30,009 zip-code rainfall records and 47 states.',
      'Four-dimension viability score (physical, rainfall, financial ROI, regulatory) ranking every facility 0–100.',
      '$180M+ total addressable market quantified; 658 priority prospects auto-flagged from 1,103 facilities.',
    ],
    metrics: [
      { value: '1,103', label: 'FACILITIES' },
      { value: '$180M+', label: 'TAM' },
      { value: '47', label: 'STATES' },
    ],
    tech: ['React', 'Node.js', 'MongoDB', 'Leaflet.js', 'Recharts', 'Auth0'],
  },
  {
    code: 'BUILD.003',
    title: 'dAilygrInd',
    subtitle: 'Intelligent Resume Matching Platform',
    classification: 'NLP / WEB',
    status: 'SHIPPED',
    featured: false,
    description:
      'Web platform that ranks resumes against job descriptions via feature extraction and semantic similarity, with an AI-driven interview assistant that evaluates soft skills without context-switching.',
    highlights: [
      'Semantic resume–JD ranking pipeline.',
      'AI interview assistant for soft-skill evaluation in-flow.',
      'Framed as a relevance / ranking optimization problem.',
    ],
    metrics: [],
    tech: ['Python', 'NLP', 'Flask', 'Bootstrap'],
  },
  {
    code: 'BUILD.004',
    title: 'RENO',
    subtitle: 'Autonomous Data Analyst Agent',
    classification: 'AGENTIC AI',
    status: 'SHIPPED',
    featured: false,
    description:
      'LLM-based agent that ingests structured datasets, performs cleaning and EDA, generates visualizations, and synthesizes actionable insights with tool-augmented reasoning.',
    highlights: [
      'Tool-augmented LLM reasoning loop.',
      'Auto-EDA with statistical summaries and charts.',
      'Bridges traditional analytics with agentic AI.',
    ],
    metrics: [],
    tech: ['LLMs', 'Python', 'Pandas', 'Agentic AI'],
  },
]

// ----------------------------------------------------------------------------
export const stats = [
  { value: 4, suffix: '', label: 'Builds Shipped' },
  { value: 2, suffix: '', label: 'Papers' },
  { value: 7, suffix: '', label: 'Years Coding' },
  { value: 3.5, suffix: '', label: 'Grad GPA', decimals: 1 },
]

// ----------------------------------------------------------------------------
export const nav = [
  { id: 'about',       label: 'About',       code: '01.ABT' },
  { id: 'research',    label: 'Research',    code: '02.RES' },
  { id: 'projects',    label: 'Projects',    code: '03.PRJ' },
  { id: 'credentials', label: 'Credentials', code: '04.EDU' },
  { id: 'modules',     label: 'Modules',     code: '05.MOD' },
  { id: 'endpoints',   label: 'Endpoints',   code: '06.COM' },
]
