// All four exercises use local, invented inputs. Neither the data nor the
// scores represent any of the research datasets or deployed systems.
export const activations = {
  Sigmoid: {
    apply: (z: number) => 1 / (1 + Math.exp(-z)),
    ticks: [0, 0.5, 1],
    note: 'Sigmoid maps every finite input between 0 and 1. Large changes near the ends of the curve barely move the output.',
  },
  Tanh: {
    apply: Math.tanh,
    ticks: [-1, 0, 1],
    note: 'Tanh is centered at zero. Negative inputs produce negative outputs, and the slope flattens toward −1 and 1.',
  },
  ReLU: {
    apply: (z: number) => Math.max(0, z),
    ticks: [0, 3, 6],
    note: 'ReLU passes positive inputs through unchanged. Try moving the weighted sum below zero to silence the neuron.',
  },
}

export const scores = {
  positive: [0.21, 0.34, 0.48, 0.56, 0.63, 0.68, 0.76, 0.82, 0.89, 0.97],
  negative: [0.04, 0.12, 0.18, 0.25, 0.31, 0.39, 0.45, 0.52, 0.61, 0.75],
}

export const requests = [
  { name: 'Search', times: [60, 62, 71, null, 70, 72, 69, 520] },
  { name: 'Upload', times: [112, 121, 109, 114, null, 128, 118, 110] },
  { name: 'Profile', times: [75, 82, 90, 85, 83, 79, 86, 76] },
]

export const workflow = ['Input', 'Plan', 'Tool', 'Observe', 'Report']

// Hand-set coordinates, displayed in full to explain cosine similarity.
export const examples = [
  { text: 'Check a court citation', vector: [1, 0.1] },
  { text: 'Retrieve a legal opinion', vector: [0.8, 0.15] },
  { text: 'Describe an image in words', vector: [0.7, 0.7] },
  { text: 'Segment a terrain image', vector: [0.1, 0.95] },
  { text: 'Classify an MRI scan', vector: [0.15, 0.8] },
]
