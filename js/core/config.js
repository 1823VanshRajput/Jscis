/**
 * config.js — global configuration & seed data
 * Central place for constants and demo/academic content used across modules.
 * Ready to be swapped for a real backend API later.
 */

export const CONFIG = {
  siteName: "JSCIS",
  siteFullName: "Journal of Science, Computing & Interdisciplinary Studies",
  issn: "2789-4162",
  eissn: "2789-4170",
  storageKeys: {
    theme: "jscis-theme",
    newsletter: "jscis-newsletter",
  },
  toastDuration: 4200,
  searchDebounce: 220,
  api: {
    // Placeholder endpoints for future backend integration.
    base: "/api",
    publications: "/api/publications",
    contact: "/api/contact",
    subscribe: "/api/subscribe",
  },
};

/**
 * Publication dataset — realistic academic records used by search, filters,
 * sliders and the publications listing.
 */
export const PUBLICATIONS = [
  {
    id: "jscis-2024-0412",
    title:
      "Federated Learning for Privacy-Preserving Diagnostics in Distributed Healthcare Networks",
    authors: "A. Rahman, L. Chen, P. Okafor",
    category: "Computer Science",
    type: "Research Article",
    volume: 7,
    issue: 3,
    year: 2024,
    doi: "10.48291/jscis.2024.0412",
    access: "Open Access",
    citations: 42,
    downloads: 3180,
    views: 9420,
    keywords: ["Federated Learning", "Privacy", "Healthcare AI", "Edge Computing"],
    excerpt:
      "We propose a communication-efficient federated learning framework that enables collaborative model training across hospitals without sharing raw patient data, achieving 96.4% diagnostic accuracy while satisfying differential-privacy guarantees.",
  },
  {
    id: "jscis-2024-0398",
    title:
      "Perovskite–Silicon Tandem Solar Cells: A Pathway to 33% Laboratory Efficiency",
    authors: "M. Alvarez, S. Gupta",
    category: "Engineering",
    type: "Research Article",
    volume: 7,
    issue: 3,
    year: 2024,
    doi: "10.48291/jscis.2024.0398",
    access: "Open Access",
    citations: 28,
    downloads: 2410,
    views: 7110,
    keywords: ["Photovoltaics", "Perovskite", "Renewable Energy", "Materials"],
    excerpt:
      "This study reports a monolithic perovskite–silicon tandem architecture with an engineered recombination layer that suppresses interfacial losses, pushing certified power-conversion efficiency beyond 33% under standard illumination.",
  },
  {
    id: "jscis-2024-0355",
    title:
      "Quantum-Resistant Cryptographic Protocols for Internet-of-Things Ecosystems",
    authors: "T. Nakamura, D. Fischer, R. Mehta",
    category: "Computer Science",
    type: "Review",
    volume: 7,
    issue: 2,
    year: 2024,
    doi: "10.48291/jscis.2024.0355",
    access: "Subscription",
    citations: 51,
    downloads: 4020,
    views: 12040,
    keywords: ["Post-Quantum", "Cryptography", "IoT", "Security"],
    excerpt:
      "A systematic review of lattice-based and hash-based signature schemes, benchmarking their feasibility on resource-constrained IoT hardware against emerging quantum-computing threats.",
  },
  {
    id: "jscis-2024-0341",
    title:
      "Microbiome-Driven Biomarkers for Early Detection of Colorectal Cancer",
    authors: "E. Santos, H. Weber",
    category: "Life Sciences",
    type: "Research Article",
    volume: 7,
    issue: 2,
    year: 2024,
    doi: "10.48291/jscis.2024.0341",
    access: "Open Access",
    citations: 33,
    downloads: 2870,
    views: 8330,
    keywords: ["Microbiome", "Oncology", "Biomarkers", "Metagenomics"],
    excerpt:
      "Shotgun metagenomic profiling of 1,240 stool samples identifies a 12-species microbial signature that predicts early-stage colorectal cancer with an AUC of 0.91.",
  },
  {
    id: "jscis-2023-0289",
    title:
      "Explainable Deep Reinforcement Learning for Adaptive Traffic Signal Control",
    authors: "K. Bianchi, J. Park",
    category: "Computer Science",
    type: "Research Article",
    volume: 6,
    issue: 4,
    year: 2023,
    doi: "10.48291/jscis.2023.0289",
    access: "Open Access",
    citations: 47,
    downloads: 3560,
    views: 10120,
    keywords: ["Reinforcement Learning", "Smart Cities", "XAI", "Transportation"],
    excerpt:
      "We introduce an attention-based policy network that reduces average urban commute delay by 23% while producing human-interpretable justifications for each signal decision.",
  },
  {
    id: "jscis-2023-0276",
    title:
      "Statistical Downscaling of Regional Climate Projections Using Generative Models",
    authors: "N. Abdi, C. Romero, F. Lindqvist",
    category: "Interdisciplinary",
    type: "Research Article",
    volume: 6,
    issue: 3,
    year: 2023,
    doi: "10.48291/jscis.2023.0276",
    access: "Open Access",
    citations: 39,
    downloads: 3005,
    views: 8890,
    keywords: ["Climate Modeling", "Generative AI", "Downscaling", "Sustainability"],
    excerpt:
      "A conditional diffusion model translates coarse climate-ensemble outputs into kilometer-scale precipitation fields, improving extreme-event fidelity over traditional statistical baselines.",
  },
  {
    id: "jscis-2023-0254",
    title:
      "Topological Data Analysis of Neuronal Connectivity in Working Memory",
    authors: "V. Petrova, G. Idris",
    category: "Life Sciences",
    type: "Research Article",
    volume: 6,
    issue: 2,
    year: 2023,
    doi: "10.48291/jscis.2023.0254",
    access: "Subscription",
    citations: 22,
    downloads: 1980,
    views: 6210,
    keywords: ["Neuroscience", "Topology", "Connectomics", "Cognition"],
    excerpt:
      "Persistent homology reveals that higher-order cavities in functional brain networks correlate with individual differences in working-memory capacity.",
  },
  {
    id: "jscis-2023-0231",
    title:
      "Green Hydrogen from Seawater: Catalyst Design for Chlorine-Free Electrolysis",
    authors: "O. Haddad, Y. Tanaka",
    category: "Engineering",
    type: "Research Article",
    volume: 6,
    issue: 1,
    year: 2023,
    doi: "10.48291/jscis.2023.0231",
    access: "Open Access",
    citations: 36,
    downloads: 2640,
    views: 7550,
    keywords: ["Hydrogen", "Electrocatalysis", "Desalination", "Clean Energy"],
    excerpt:
      "A nickel–iron layered double-hydroxide catalyst enables direct seawater splitting with negligible chlorine evolution, sustaining 500 hours of stable operation.",
  },
  {
    id: "jscis-2022-0198",
    title:
      "Ethical Governance Frameworks for Generative AI in Higher Education",
    authors: "R. Mehta, S. Owusu",
    category: "Interdisciplinary",
    type: "Perspective",
    volume: 5,
    issue: 4,
    year: 2022,
    doi: "10.48291/jscis.2022.0198",
    access: "Open Access",
    citations: 64,
    downloads: 5210,
    views: 15300,
    keywords: ["AI Ethics", "Education", "Policy", "Governance"],
    excerpt:
      "We propose a tiered governance model balancing academic integrity, accessibility and innovation for the responsible adoption of generative AI in universities.",
  },
];

export const RESEARCH_AREAS = [
  {
    name: "Computer Science & AI",
    count: 428,
    desc: "Machine learning, cybersecurity, distributed systems, quantum computing and human-computer interaction.",
    icon: "cpu",
  },
  {
    name: "Engineering & Technology",
    count: 356,
    desc: "Materials science, renewable energy, robotics, and sustainable infrastructure innovation.",
    icon: "wrench",
  },
  {
    name: "Life & Health Sciences",
    count: 312,
    desc: "Genomics, neuroscience, biomedical engineering, and translational clinical research.",
    icon: "activity",
  },
  {
    name: "Physical & Chemical Sciences",
    count: 274,
    desc: "Condensed-matter physics, catalysis, astrophysics, and computational chemistry.",
    icon: "atom",
  },
  {
    name: "Environmental Studies",
    count: 198,
    desc: "Climate science, ecology, conservation, and sustainability policy.",
    icon: "leaf",
  },
  {
    name: "Interdisciplinary Studies",
    count: 241,
    desc: "Data science for social good, computational humanities, and science policy.",
    icon: "share",
  },
];

export const TESTIMONIALS = [
  {
    text: "The peer-review process at JSCIS was rigorous yet remarkably efficient. The editorial feedback genuinely strengthened our methodology before publication.",
    name: "Dr. Aisha Rahman",
    role: "Associate Professor, Distributed Systems",
    rating: 5,
  },
  {
    text: "Publishing open access with JSCIS gave our climate research the global visibility it needed. Downloads exceeded 3,000 within the first quarter.",
    name: "Prof. Carlos Romero",
    role: "Director, Climate Analytics Lab",
    rating: 5,
  },
  {
    text: "Transparent timelines and a truly constructive reviewer panel. JSCIS has become my first choice for interdisciplinary computational work.",
    name: "Dr. Nadia Abdi",
    role: "Senior Researcher, Applied ML",
    rating: 5,
  },
  {
    text: "As an early-career researcher, the mentorship-oriented review comments were invaluable. I felt supported rather than judged.",
    name: "Dr. Elena Santos",
    role: "Postdoctoral Fellow, Genomics",
    rating: 5,
  },
  {
    text: "The indexing reach and DOI infrastructure are on par with the largest publishers, but the process felt personal and responsive.",
    name: "Prof. Takeshi Nakamura",
    role: "Chair, Cybersecurity Research Group",
    rating: 5,
  },
];
