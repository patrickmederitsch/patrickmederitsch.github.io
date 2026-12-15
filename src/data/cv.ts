
interface CVEntry {
  title: string;
  organization?: string;
  period?: string;
  description?: string;
  projectId?: string;
}

interface CV {
  pdf?: string;
  experience: CVEntry[];
  education: CVEntry[];
  research: CVEntry[];
  achievements: CVEntry[];
  technicalSkills: { category: string; skills: string[] }[];
}

export const cv: CV = {
  pdf: "/documents/patrick-mederitsch-cv.pdf",

  // List professional roles by start date, newest first.
  experience: [
    {
      title: "University Assistant – Applied AI",
      organization:
        "Institute for Mechatronics and Power Electronics, TU Wien, Austria",
      period: "Jun 2025 – Present",
      description:
        "Research in Prof. Uwe Drofenik’s team on reinforcement learning as an alternative to hand-designed control strategies for power converters. Development of simulation environments, learning algorithms and experimental evaluation pipelines, bridging simulation and real-time hardware deployment.",
    },
    {
      title: "Researcher – Intelligent Systems and Certification of AI",
      organization:
        "Software Competence Center Hagenberg (SCCH), Austria",
      period: "Oct 2023 – Jun 2025",
      description:
        "Research in Dr. Bernhard Nessler’s team on human–LLM interaction. Co-developed The Turing Game, an experimental platform integrating multiple language models into a gamified Turing-test setting, and co-authored the associated NeurIPS 2024 workshop paper.",
    },
    {
      title: "Pre-Doctoral Student",
      organization:
        "Institute for Machine Learning, Johannes Kepler University Linz",
      period: "Jan 2022 – Sep 2023",
      description:
        "Research under the supervision of Prof. Sepp Hochreiter and Dr. Bernhard Nessler. Developed Action Field Learning, a biologically inspired approach to learning world models from action–observation sequences, combining modern Hopfield networks with autoregressive prediction.",
    },
    {
      title: "Research and Development Engineer",
      organization:
        "Propagation Ideas & Solutions GmbH (PIDSO), Vienna, Austria",
      period: "Jan 2020 – Sep 2023",
      description:
        "Investigated deep-learning-based drone classification using rotor micro-Doppler signatures, working at the intersection of machine learning, radar signal processing and real-world sensing.",
    },
  ],

  education: [
    {
      title: "M.Sc. Artificial Intelligence",
      organization:
        "Johannes Kepler University (JKU), Linz, Austria",
      period: "2020 – 2023",
      description:
        "Specialised in machine learning and neural networks. Master's thesis: Action Field Learning, advised by Prof. Sepp Hochreiter, with Dr. Bernhard Nessler. Developed a biologically inspired approach to learning world models from an agent’s sensorimotor experience.",
    },
    {
      title: "B.Sc. Mechatronics / Robotics",
      organization:
        "University of Applied Sciences Technikum Vienna, Austria",
      period: "2017 – 2020",
      description:
        "Interdisciplinary education in mechanics, electronics, robotics, control and software engineering. Graduated with honours.",
    },
  ],

  research: [
    {
      title: "Computational Mathematics – Maker–Breaker Domination Game",
      organization: "Collaboration with Dr. Oliver Roche-Newton",
      description:
        "Applied constraint programming using MiniZinc to computationally explore graph configurations for a combinatorial game-theoretic research problem. Contributions acknowledged in Führer et al. (2026), The minimum degree question for the Maker Breaker Domination Game.",
    },
  ],

  achievements: [
    {
      title: "NeurIPS 2024 Workshop Contribution",
      description:
        "Co-author of The Turing Game, presented at the First Workshop on System-2 Reasoning at Scale.",
    },
    {
      title: "First-Author Conference Publications",
      period: "2025 – 2026",
      description:
        "First-author research contributions to international power electronics conferences on reinforcement learning and AI-based control.",
    },
    {
      title: "Elected Year Representative",
      organization:
        "University of Applied Sciences Technikum Vienna",
      description:
        "Served as a point of contact between fellow students and programme staff.",
    },
  ],

  technicalSkills: [
    {
      category: "Machine learning",
      skills: [
        "Reinforcement learning",
        "Deep neural networks",
        "Recurrent architectures",
        "World models",
        "LLM-based systems",
      ],
    },
    {
      category: "Programming and tools",
      skills: ["Python", "PyTorch", "Gymnasium", "Stable-Baselines3", "MiniZinc"],
    },
    {
      category: "Engineering",
      skills: [
        "Simulation of dynamical systems",
        "Feedback control",
        "Real-time control deployment",
      ],
    },
  ],
};
