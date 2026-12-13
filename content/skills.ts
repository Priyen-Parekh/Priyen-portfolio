import { projects } from './projects'
import { roles } from './profile'
export const evidence = [
  ...projects.map((p) => ({
    title: p.title,
    path: '/projects/' + p.slug,
    summary: p.summary,
    tools: [...p.tech, ...p.topics],
  })),
  {
    title: 'L3CV',
    path: '/research/l3cv',
    summary: 'Retrieve candidate cases and evaluate whether a citation supports a claim.',
    tools: [
      'Python',
      'LLMs',
      'Flask',
      'NLP',
      'Retrieval-augmented generation',
      'Model evaluation',
      'Generative AI',
    ],
  },
  {
    title: 'FACET',
    path: '/research/facet',
    summary:
      'Learn from narrative embeddings and psycholinguistic features, then pool facet predictions.',
    tools: [
      'LLMs',
      'Mistral',
      'Embeddings',
      'Contrastive learning',
      'Transformers',
      'Multimodal learning',
      'NLP',
      'Deep Learning',
      'Regression',
      'Model evaluation',
    ],
  },
  ...roles.map((r) => ({
    title: r.company,
    summary: r.tasks[0],
    tools: r.skills,
    path: '/experience#' + r.id,
  })),
  {
    title: 'AWS Databases for Agentic AI Demonstrated',
    path: '/credentials',
    tools: ['AWS'],
    summary: 'A training course on databases for AI agents, completed in November 2026.',
  },
]
export const skillGroups = [
  ['Programming', ['Python', 'SQL', 'JavaScript', 'R', 'HTML', 'CSS']],
  [
    'Machine learning',
    [
      'Machine Learning',
      'Model evaluation',
      'Regression',
      'Classification',
      'Supervised and unsupervised learning',
      'Clustering',
      'Ensembles',
      'Feature engineering',
      'Dimensionality reduction',
    ],
  ],
  [
    'Deep learning',
    [
      'Deep Learning',
      'CNNs',
      'Transformers',
      'Multimodal learning',
      'Computer Vision',
      'Contrastive learning',
      'Transfer learning',
      'Semantic segmentation',
      'Fine-tuning',
      'RNNs',
    ],
  ],
  [
    'NLP & generative AI',
    [
      'NLP',
      'Generative AI',
      'LLMs',
      'Mistral',
      'Embeddings',
      'Retrieval-augmented generation',
      'Agentic AI',
      'DistilBERT',
      'Prompt engineering',
    ],
  ],
  [
    'Frameworks & libraries',
    [
      'PyTorch',
      'TensorFlow',
      'scikit-learn',
      'Hugging Face',
      'XGBoost',
      'librosa',
      'FiftyOne',
      'Pandas',
      'NumPy',
      'spaCy',
      'NLTK',
    ],
  ],
  [
    'Data & visualization',
    [
      'Exploratory data analysis',
      'Leaflet',
      'Recharts',
      'Business intelligence',
      'Statistical analysis',
      'Matplotlib',
      'Seaborn',
      'Tableau',
      'Power BI',
    ],
  ],
  [
    'Application development & deployment',
    [
      'React',
      'Node.js',
      'Express',
      'Flask',
      'Vercel',
      'AWS',
      'Git',
      'GitHub',
      'Docker',
      'Google Cloud Platform',
    ],
  ],
  ['Databases', ['Neon', 'MongoDB', 'PostgreSQL', 'MySQL']],
] as const
const extra: Record<string, string[]> = {
  Classification: ['brain-tumor-classification', 'rumblr', 'sentiment-fairness'],
  'Model evaluation': [
    'brain-tumor-classification',
    'mars-terrain-segmentation',
    'sentiment-fairness',
  ],
  Ensembles: ['rumblr'],
  'Feature engineering': ['rumblr'],
  'Fine-tuning': ['brain-tumor-classification', 'sentiment-fairness'],
  'Statistical analysis': ['reno'],
  PostgreSQL: ['shreeji'],
}
export const mapSkill = (name: string) =>
  evidence.filter(
    (item) => item.tools.includes(name) || extra[name]?.some((key) => item.path.endsWith(key)),
  )
