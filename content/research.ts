// Academic content is deliberately distinct from engineering projects and lab simulations.
// Use the manuscript byline for FACET. Its arXiv landing page reverses the last two authors.
export type ResearchSlug = 'l3cv' | 'facet'

export type Stage = {
  label: string
  title: string
  detail: string
}

type Study = {
  slug: ResearchSlug
  name: string
  title: string
  question: string
  summary: string
  status: string
  dates: string
  byline: string[]
  challenge: string
  contribution: string
  workflow: Stage[]
  architecture: string
  evaluation: string
  limits: string
  record: string
  source: string
  identifier: string
  published: string
  bibtex: string
}

export const studies: Record<ResearchSlug, Study> = {
  l3cv: {
    slug: 'l3cv',
    name: 'L3CV',
    title: 'L3CV: A Framework for Legal Contextual Citation Checking and Verification',
    question: 'Does the cited case exist, and does it support the argument?',
    summary:
      'I worked on a system that checks how a legal citation is written, finds the case in CourtListener and asks a language model ensemble to assess how the citation is used.',
    status: 'IEEE conference paper · ICECET 2026',
    dates: 'August 2025 – July 2026',
    byline: ['Priyen Keyur Parekh', 'Xihao Xie', 'Jia Zhang'],
    challenge:
      'A language model can invent a case with a perfectly plausible citation. It can also cite a real decision for a claim the court never made. Those errors look similar on the page, but a database lookup can only resolve the first.',
    contribution:
      'I built a Flask workflow that checks citation format and retrieves matching records. When a lookup returns several candidates, I use a scoring rule to rank them. The contextual review then has a specific authority to compare against the writer’s claim.',
    architecture:
      'Start with a citation selected from a passage. Follow it from the first format check to the review a reader sees.',
    workflow: [
      {
        label: 'Legal text',
        title: 'Start with the claim',
        detail:
          'A passage gives the reason for citing a case. Keeping the surrounding argument available makes it possible to ask whether the authority actually supports it.',
      },
      {
        label: 'Extraction',
        title: 'Select the citation',
        detail:
          'The reader picks out a citation and supplies it to the Flask app. The parser separates the volume, reporter, first page and year from that input.',
      },
      {
        label: 'Format',
        title: 'Check Bluebook-style conventions',
        detail:
          'Rules normalize spacing and inspect the case name, reporter, court and year. A correctly formatted reference can still point to an invented decision.',
      },
      {
        label: 'Retrieval',
        title: 'Look up the authority',
        detail:
          'The normalized citation goes to CourtListener for a database lookup. One reference may match several records. An empty result also warrants review because a database can have gaps.',
      },
      {
        label: 'Ranking',
        title: 'Resolve ambiguous matches',
        detail:
          'A matching decision year carries the most weight. The court, publication status, reporter and a capped citation count help rank the remaining candidates.',
      },
      {
        label: 'Context',
        title: 'Assess the citation in context',
        detail:
          'Several language models compare the supplied context with the citation and retrieved metadata. An aggregation step combines their assessments. Agreement alone cannot establish legal correctness.',
      },
      {
        label: 'Report',
        title: 'Return evidence for review',
        detail:
          'The response brings together the normalized citation, the best database match, alternative candidates and model feedback. A reader can inspect the underlying decision before relying on it.',
      },
    ],
    evaluation:
      'We evaluated 120 curated legal citations. The existence check asks whether a cited authority is real. The acceptance rate asks how often a fabricated citation slipped through. The two percentages answer different questions.',
    limits:
      'The evaluation covers a curated sample. A correct match says little about whether the ruling supports a particular claim. Ambiguous records, gaps in database coverage and model errors still call for human review.',
    record: 'https://doi.org/10.1109/ICECET65726.2026.11633264',
    source: 'https://github.com/Priyen-Parekh/L3CV',
    identifier: '10.1109/ICECET65726.2026.11633264',
    published: '2026-07',
    bibtex: `@inproceedings{parekh2026l3cv,
  author = {Parekh, Priyen Keyur and Xie, Xihao and Zhang, Jia},
  title = {{L3CV}: A Framework for Legal Contextual Citation Checking and Verification},
  booktitle = {2026 6th International Conference on Electrical, Computer and Energy Technologies (ICECET)},
  year = {2026},
  month = jul,
  pages = {1--6},
  publisher = {IEEE},
  doi = {10.1109/ICECET65726.2026.11633264}
}`,
  },
  facet: {
    slug: 'facet',
    name: 'FACET',
    title:
      'FACET: Facet Aware Contrastive Embeddings for Traits — Big Five Estimation from Life Narratives',
    question: 'What can a life story tell us about personality?',
    summary:
      'I studied how language in life interviews relates to the Big Five. We trained a model to learn six narrower facets of each trait before estimating its overall score.',
    status: 'arXiv preprint · November 2026',
    dates: 'January 2026 – November 2026',
    byline: ['Balakrishnan Arumugam', 'Priyen Parekh', 'Joshua Oltmanns', 'Mehak Gupta'],
    challenge:
      'The words people choose and the stories they tell offer different clues about personality. Both signals are weak. We asked whether learning the smaller traits that make up each Big Five domain could help the model find those clues.',
    contribution:
      'As an equal contributor, I developed a three-stage pipeline that combines frozen Mistral embeddings with a transformer for psycholinguistic features. I worked on contrastive learning for 30 NEO facets and attention pooling for continuous domain scores.',
    architecture:
      'Two encoders read the same interview. Each domain model combines those views, learns six facet representations and pools them into one score.',
    workflow: [
      {
        label: 'Narrative',
        title: 'Read a life narrative',
        detail:
          'The text view starts from a transcript of a life-story interview. The study kept these personal narratives confidential and processed them locally.',
      },
      {
        label: 'Mistral',
        title: 'Encode the language',
        detail:
          'Frozen Mistral-7B-v0.1 encodes the transcript. Averaging the final token states gives a 4,096-dimensional vector, which a learned projection maps to 256 dimensions.',
      },
      {
        label: 'Features',
        title: 'Count patterns in the words',
        detail:
          'The second view contains 65 LIWC category scores and 10 NRC emotion scores from the same interview. These 75 values summarize lexical patterns without preserving word order.',
      },
      {
        label: 'Transformer',
        title: 'Learn relationships among features',
        detail:
          'A feature tokenizer gives each scalar its own embedding. Two transformer layers model relationships between the resulting tokens and produce a 256-dimensional representation.',
      },
      {
        label: 'Fusion',
        title: 'Combine the two views',
        detail:
          'The full model concatenates both vectors. We also compared a learned weighting of the two views, which helped some traits but gave no consistent advantage across all five.',
      },
      {
        label: 'Facets',
        title: 'Learn 30 facet embeddings',
        detail:
          'Six projection heads per domain learn from pairs of participants. A contrastive loss pulls together pairs on the same side of a facet’s training median and separates pairs on opposite sides.',
      },
      {
        label: 'Attention',
        title: 'Weight the six facets',
        detail:
          'Attention learns how much each of the six embeddings contributes to the domain representation. We compared this with averaging and concatenating the embeddings.',
      },
      {
        label: 'Prediction',
        title: 'Estimate continuous scores',
        detail:
          'Five separately trained regression models each estimate one domain score. The study measured the relationship between these estimates and self-reported scores across held-out participants.',
      },
    ],
    evaluation:
      'We studied 1,332 participants in the St. Louis Personality and Aging Network and held out 266 for testing. Training the three stages together reduced mean squared error across all five domains compared with training in stages. Attention pooling also gave the lowest error of the three pooling methods.',
    limits:
      'The test used one split and one random seed. Participants were 55 to 64 years old and lived in one region. The model explained very little variation in Neuroticism. These group-level associations cannot support decisions about an individual’s health, employment or personality.',
    record: 'https://arxiv.org/abs/2611.23560',
    source: 'https://github.com/AI-for-Health-Data/OCEANprediction',
    identifier: 'arXiv:2611.23560',
    published: '2026-11-17',
    bibtex: `@misc{arumugam2026facet,
  author = {Arumugam, Balakrishnan and Parekh, Priyen and Oltmanns, Joshua and Gupta, Mehak},
  title = {{FACET}: Facet Aware Contrastive Embeddings for Traits --- Big Five Estimation from Life Narratives},
  year = {2026},
  eprint = {2611.23560},
  archivePrefix = {arXiv},
  primaryClass = {cs.AI},
  url = {https://arxiv.org/abs/2611.23560}
}`,
  },
}

export const conference = {
  title:
    '2026 6th International Conference on Electrical, Computer and Energy Technologies (ICECET)',
  details: 'Rome, Italy · July 6–9, 2026 · Paper 1523',
  url: 'https://www.icecet.com/2026/',
  certificate: '/certificates/icecet.pdf',
}

export const citationResults = [
  ['120', 'Legal citations evaluated'],
  ['97%', 'Citation existence accuracy'],
  ['4%', 'Hallucination acceptance rate'],
] as const

// Table 2 of arXiv:2611.23560v1. All values are across the test set, never individual scores.
export const domainResults = [
  { name: 'Openness', r2: 0.328, auc: 0.694, pearson: 0.596 },
  { name: 'Conscientiousness', r2: 0.18, auc: 0.664, pearson: 0.43 },
  { name: 'Extraversion', r2: 0.154, auc: 0.66, pearson: 0.402 },
  { name: 'Agreeableness', r2: 0.065, auc: 0.61, pearson: 0.269 },
  { name: 'Neuroticism', r2: 0.008, auc: 0.605, pearson: 0.148 },
]

export const domainMetrics = {
  r2: {
    label: 'Domain R²',
    detail:
      'R² measures how much variation in self-reported scores the model explains relative to predicting the test-set mean. Openness had the strongest signal.',
  },
  auc: {
    label: 'Mean facet AUC',
    detail:
      'The area under the ROC curve measures how well a model ranks high and low facet scores. Each bar averages six facets. Chance ranking gives 0.5. The strongest individual facet reached 0.740.',
  },
  pearson: {
    label: 'Pearson r',
    detail:
      'Pearson’s r measures the linear relationship between estimated and reported scores. Values run from −1 to +1. All five estimates here have positive correlations.',
  },
}
