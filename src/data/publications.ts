interface PublicationVenue {
  year: number;
  venue: string;
  type: string;
  authorNote?: string;
  doi?: string;
  paperUrl?: string;
  paperLabel?: string;
  pdfUrl?: string;
  codeUrl?: string;
  bibtex?: string;
}

export type Publication = {
  title: string;
  authors: string[];
} & (PublicationVenue | { venues: [PublicationVenue, ...PublicationVenue[]] });

export const publications: Publication[] = [
  // 2026
  {
    title: "Training a DNN Rotor-Flux Estimator for Induction-Machine Drives",
    authors: [
      "Patrick Mederitsch",
      "Markus Vogelsberger",
      "Uwe Drofenik"
    ],
    year: 2026,
    venue: "15th International Conference on Renewable Energy Research and Applications (ICRERA)",
    type: "Conference Paper",
  },
  {
    title: "Novel AI-Based Input Current Control of Three-Phase PFC Rectifiers",
    authors: [
      "Patrick Mederitsch",
      "Johann W. Kolar",
      "Uwe Drofenik"
    ],
    year: 2026,
    venue: "International Power Electronics Conference (IPEC-Nagasaki 2026 – ECCE Asia)",
    type: "Conference Paper",
	doi: "10.23919/IPEC-Nagasaki2026-EC64663.2026.11597552",
	paperUrl: "https://ieeexplore.ieee.org/document/11597552",
  },

  // 2025
  {
    title: "Exploring Reinforcement Learning Algorithms for Current Control of Single-Phase AC/DC Full-Bridge Converters",
    authors: [
      "Patrick Mederitsch",
      "Johann W. Kolar",
      "Uwe Wilhelm Drofenik"
    ],
    year: 2025,
    venue: "14th International Conference on Renewable Energy Research and Applications (ICRERA)",
    type: "Conference Paper",
    doi: "10.1109/ICRERA66237.2025.11283920",
    paperUrl: "https://ieeexplore.ieee.org/document/11283920",
  },
  {
    title: "AI-Based Approach for Exploring Power Electronics Employing Reinforcement Learning",
    authors: [
      "Patrick Mederitsch",
      "Johann W. Kolar",
      "Uwe Wilhelm Drofenik"
    ],
    year: 2025,
    venue: "51st Annual Conference of the IEEE Industrial Electronics Society (IECON)",
    type: "Conference Paper",
    doi: "10.1109/IECON58223.2025.11221836",
    paperUrl: "https://ieeexplore.ieee.org/document/11221836",
  },
  {
    title: "The Turing Game",
    authors: [
      "Michal Lewandowski",
      "Simon Lucas Schmid",
      "Patrick Mederitsch",
      "Alexander Aufreiter",
      "Gregor Aichinger",
      "Felix Nessler",
      "Severin Bergsmann",
      "Viktor Szolga",
      "Tobias Halmdienst",
      "Bernhard Nessler"
    ],
    venues: [
      {
        year: 2025,
        venue: "1st Workshop on Advancing Artificial Intelligence through Theory of Mind (ToM4AI), AAAI",
        type: "Workshop Paper",
        authorNote: "Simon Lucas Schmid is listed as Simon Schmid in the AAAI entry.",
        paperUrl: "https://arxiv.org/abs/2505.03770",
      },
      {
        year: 2024,
        venue: "1st Workshop on System-2 Reasoning at Scale, NeurIPS",
        type: "Workshop Paper",
        paperUrl: "https://openreview.net/forum?id=YiquAWqFw3",
      },
    ],
  },

  // 2023
  {
    title: "Action Field Learning",
    authors: [
      "Patrick Mederitsch"
    ],
    year: 2023,
    venue: "Johannes Kepler University Linz",
    type: "Master's Thesis",
	paperUrl: "/publications/ActionFieldLearning.pdf"
  },
];

