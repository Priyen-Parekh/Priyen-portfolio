export const topics = [
  'Agentic AI',
  'Generative AI',
  'Machine Learning',
  'Deep Learning',
  'Computer Vision',
  'NLP',
  'Audio Intelligence',
  'Data Engineering',
  'Full-Stack Development',
] as const

export type Topic = (typeof topics)[number]

export type Project = {
  slug: string
  title: string
  summary: string
  tech: string[]
  topics: Topic[]
  kind: string
  team?: string
  source?: { href: string; label: string }
  question: string
  problem: string
  approach: string
  steps: [string, string][]
  finding: string
  limitations: string
  next: string
}

const smu = 'SMU coursework · Spring 2026'
const mlTeam = 'Priyen Keyur Parekh, Tuan Thanh Pham and Balakrishnan Arumugam'
const hydroTeam = 'Priyen Parekh, Devarsh Shah and Darshilkumar Italiya'
const notebooks = 'https://github.com/Priyen-Parekh/MLNN/blob/main/'
const hydro = 'https://github.com/Priyen-Parekh/HydroHeard/tree/main/'

export const projects: Project[] = [
  {
    slug: 'reno',
    title: 'Reno',
    summary:
      'An autonomous data analyst agent that uses Python tools to clean tables, explore patterns and explain what it finds.',
    tech: ['Python', 'Pandas', 'LLMs', 'Agentic AI', 'Exploratory data analysis'],
    topics: ['Agentic AI', 'Generative AI', 'Data Engineering'],
    kind: 'Engineering prototype',
    question: 'Which calculation should the agent run next?',
    problem:
      'A table of orders might look ready to chart until a date column contains text or a missing amount gets counted as zero. An analyst checks those assumptions before trusting a trend. Reno brings those checks into the analysis workflow.',
    approach:
      'I split the work between a language model and Python. The model chooses an analysis step, then a tool computes the result. That division makes it possible to choose a different next step when the data calls for it. A fixed sequence of operations would be easier to repeat, but less able to respond to an unexpected column.',
    steps: [
      ['Read the table', 'Load structured data into Pandas and inspect its columns.'],
      [
        'Plan a step',
        'Choose a cleaning, summary or visualization tool based on what is known so far.',
      ],
      ['Run the tool', 'Compute a statistic, clean the data or prepare a chart in Python.'],
      ['Inspect the output', 'Use the observation to choose another step or finish the analysis.'],
      [
        'Explain the result',
        'Connect the statistical summary to the patterns visible in the chart.',
      ],
    ],
    finding:
      'The prototype combines data preparation, exploratory statistics, charts and written observations in a single workflow. The lab illustrates how the next operation depends on the previous result.',
    limitations:
      'I have no published benchmark for the agent’s accuracy or time savings. The interactive example uses synthetic data and fixed actions so its arithmetic is easy to inspect.',
    next: 'I would test tables with known totals, duplicate rows and missing values. I’d score numerical answers separately from whether the written explanation reflects the evidence.',
  },
  {
    slug: 'brain-tumor-classification',
    title: 'Brain Tumor MRI Classification',
    summary:
      'A comparison of three approaches to classifying brain MRI images, from a small CNN to a selectively fine-tuned Swin Transformer.',
    tech: [
      'Python',
      'PyTorch',
      'Hugging Face',
      'Transformers',
      'CNNs',
      'Transfer learning',
      'scikit-learn',
    ],
    topics: ['Computer Vision', 'Deep Learning', 'Machine Learning'],
    kind: smu,
    team: mlTeam,
    source: {
      href: notebooks + 'Fine-Tuning-Swin-Transformer.html',
      label: 'View notebook',
    },
    question: 'How much of the model needs to adapt?',
    problem:
      'We wanted to know how much a model trained on everyday photographs could learn from MRI scans. We had 5,600 training images and 1,600 test images, split evenly across glioma, meningioma, pituitary tumor and no tumor.',
    approach:
      'We trained three models on the same four labels. Holding the task constant let us compare a small network trained from scratch with two ways of adapting Swin-Tiny. We examined class recall alongside accuracy because a strong average can hide a weak category.',
    steps: [
      [
        'Three-block CNN',
        'Train all layers from scratch. This gave us a baseline with 94,212 trainable parameters.',
      ],
      [
        'Frozen Swin-Tiny',
        'Keep the pretrained encoder fixed and fit only the four-class head with 3,076 trainable parameters.',
      ],
      [
        'Selective fine-tuning',
        'Update the last two encoder stages, final normalization and classifier. Use a lower learning rate for the encoder than for the new head.',
      ],
    ],
    finding:
      'Selective fine-tuning reached 95.31% accuracy in the notebook. Recall varied by class. The model identified 82.5% of the glioma images and all of the no-tumor images in this split.',
    limitations:
      'The training loop used the test split to select the best checkpoint. That can inflate the reported result. This is a classroom experiment with no clinical validation.',
    next: 'I would split the data by patient, reserve a validation set for checkpoint selection and use an untouched test set for the final comparison. I’d review glioma errors first.',
  },
  {
    slug: 'mars-terrain-segmentation',
    title: 'Mars Terrain Segmentation',
    summary:
      'A pixel-by-pixel study of Martian terrain using rover images, sparse labels and a transformer with a separate boundary detector.',
    tech: [
      'Python',
      'PyTorch',
      'Hugging Face',
      'FiftyOne',
      'Transformers',
      'Semantic segmentation',
    ],
    topics: ['Computer Vision', 'Deep Learning', 'Machine Learning'],
    kind: smu,
    team: mlTeam,
    source: {
      href: notebooks + 'Fine-Tuning-U-Net.html',
      label: 'View notebook',
    },
    question: 'Where does one type of terrain end?',
    problem:
      'A single Curiosity frame can contain sand, soil, bedrock and the rover itself. Some regions lack labels. We needed a model that could outline individual regions and an evaluation that accounted for ambiguity.',
    approach:
      'We explored adapting IBM–NASA’s Prithvi design to RGB imagery. We used FiftyOne to work with 6,000 S5Mars images, split into 5,400 for training and 600 for validation. We compared a baseline with an untrained head against a model trained on terrain labels.',
    steps: [
      [
        'RGB adapter',
        'Pair and average the six input channels of the patch projection to accept three-channel rover images.',
      ],
      [
        'Transformer encoder',
        'Collect features from four depths of a Prithvi-style encoder, then reshape the patch tokens into spatial grids.',
      ],
      [
        'Region and edge heads',
        'Fuse the grids into a pixel map. A second head predicts boundaries using the deepest features.',
      ],
      [
        'Validation',
        'Compare predicted regions with annotated pixels using intersection over union and pixel accuracy.',
      ],
    ],
    finding:
      'We built a segmentation pipeline with an auxiliary edge objective. The training loss combined weighted cross-entropy, Dice loss for overlap and a boundary term. The notebook includes the input frames, annotations and predictions.',
    limitations:
      'The checkpoint loader reported missing and unexpected keys, so we could not confirm that the pretrained weights transferred. Two validation summaries also disagree. The experiment does not establish a performance gain.',
    next: 'I would check every weight name and shape before training, specify how to exclude unlabeled pixels, then rerun both models with a single evaluation function.',
  },
  {
    slug: 'rumblr',
    title: 'RUMBLR',
    summary:
      'An audio pipeline for separating elephant vocalizations from engine noise and distinguishing rumbles, trumpets and roars.',
    tech: ['Python', 'librosa', 'scikit-learn', 'XGBoost', 'Flask', 'Signal processing'],
    topics: ['Audio Intelligence', 'Machine Learning'],
    kind: 'Hackathon prototype',
    team: hydroTeam,
    source: { href: hydro + 'Heard', label: 'View source' },
    question: 'What survives when you remove the noise?',
    problem:
      'An engine and an elephant can both generate low-frequency energy. Filtering out everything below a cutoff risks removing the very call a researcher wants to study.',
    approach:
      'Our team explored the harmonic structure of the calls. A series of evenly spaced frequency peaks can help isolate a vocalization even where the noise overlaps it. We then compared individual classifiers with a voting ensemble.',
    steps: [
      [
        'Estimate noise',
        'Use a short noise reference and a time–frequency representation to characterize the interference.',
      ],
      [
        'Isolate a call',
        'Experiment with spectral subtraction, Wiener filtering and masks around harmonic peaks.',
      ],
      [
        'Describe the sound',
        'Use librosa to measure pitch, energy and the distribution of energy across frequencies.',
      ],
      [
        'Compare classifiers',
        'Evaluate random forests, XGBoost, a support vector machine and a voting ensemble.',
      ],
    ],
    finding:
      'The prototype connects audio cleanup with call-type classification. The validation script uses stratified five-fold cross-validation for accuracy and macro F1, giving each call type equal weight in the F1 average.',
    limitations:
      'The prototype includes multiple filtering variants. The saved materials do not establish a reproducible fold-by-fold score or performance on unseen recording sites.',
    next: 'I would group related clips by recording session before splitting them, then compare classifiers on both clean and noisy versions of the same held-out recordings.',
  },
  {
    slug: 'hydro-heard',
    title: 'Hydro Heard',
    summary:
      'A map and ranking tool for comparing rainwater harvesting opportunities at data centers across the United States.',
    tech: ['JavaScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Leaflet', 'Recharts'],
    topics: ['Data Engineering', 'Full-Stack Development'],
    kind: 'Hackathon prototype',
    team: hydroTeam,
    source: { href: hydro + 'Hydro', label: 'View source' },
    question: 'Which roofs are worth a closer look?',
    problem:
      'Sorting data centers by square footage alone misses smaller sites in wetter regions. A useful shortlist needs to show why a location ranks well and how sensitive that ranking is to local assumptions.',
    approach:
      'We combined facility records with monthly state rainfall estimates and water rates. An Express service uses MongoDB records to estimate annual collection and avoided water costs. The React interface pairs an interactive Leaflet map with Recharts comparisons.',
    steps: [
      [
        'Filter the records',
        'Require a name, state and positive area. Retain coordinates for mapping.',
      ],
      [
        'Estimate collection',
        'Multiply area by monthly rainfall, a 0.62 conversion factor and an assumed 80% collection efficiency.',
      ],
      [
        'Rank the opportunities',
        'Combine size, rainfall, modeled water cost savings and a state-level regulatory score.',
      ],
      [
        'Inspect the shortlist',
        'Use geographic and state views to compare candidates before a site survey.',
      ],
    ],
    finding:
      'Applying the project’s data filter to 1,374 source rows leaves 1,103 records across 43 states. This is the size of the filtered dataset. Multiple records could represent the same site.',
    limitations:
      'State averages hide local rainfall and utility rates. Facility area may overstate usable roof area, and storage capacity limits how much water a site can actually use.',
    next: 'I would validate roof footprints against site plans, model tank capacity and compare the estimates against metered collection at a few pilot locations.',
  },
  {
    slug: 'sentiment-fairness',
    title: 'Name Sensitivity in Sentiment Analysis',
    summary:
      'A controlled DistilBERT experiment that changes one name at a time to measure how much the sentiment score moves.',
    tech: ['Python', 'PyTorch', 'Hugging Face', 'Transformers', 'NLP', 'DistilBERT'],
    topics: ['NLP', 'Machine Learning', 'Deep Learning'],
    kind: smu,
    team: mlTeam,
    source: {
      href: notebooks + 'Combined_clean%20%281%29.html',
      label: 'View notebook',
    },
    question: 'Can a name change the score of a compliment?',
    problem:
      'A model trained on movie reviews may rely on unexpected cues when it reads workplace feedback. We tested whether a classifier’s confidence changed when the praise stayed the same but the person’s name changed.',
    approach:
      'We started with DistilBERT trained for binary sentiment on SST-2. Using a single positive sentence, we substituted ten names in two groups of five. We compared the original model with a version fine-tuned on those same examples.',
    steps: [
      [
        'Hold the sentence fixed',
        'Insert each name into the same sentence praising someone’s work on a project.',
      ],
      [
        'Measure confidence',
        'Convert the model outputs into probabilities and compare the groups’ mean positive scores.',
      ],
      [
        'Fine-tune on name swaps',
        'Give each example the same positive label and run three training epochs.',
      ],
      [
        'Repeat the comparison',
        'Check the size and direction of the difference alongside a two-sample t-test.',
      ],
    ],
    finding:
      'The difference in mean positive probability changed from approximately +0.000012 to −0.000025. The gap changed direction and grew in absolute size even as the p-value increased. The effect was tiny in both runs.',
    limitations:
      'We reused the training sentences for evaluation. One positive template and ten names cannot establish whether a model is fair across contexts or groups.',
    next: 'I would hold out both names and sentence templates, include neutral and negative examples, and report confidence intervals for the score differences.',
  },
]
