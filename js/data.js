// All the text and links on the site. Edit this file to change content;
// the layout lives in index.html / css/styles.css and never needs touching.
//
// Notes
// - Order in each list = order on the page.
// - Image paths are relative to the site root (put files in assets/).
// - Leave a field as "" (or remove it) to hide it.

window.PORTFOLIO_DATA = {
  site: {
    logo: 'shock_wave3', // shown as <shock_wave3 /> in the top-left
    headline: 'Software Engineer II · Brain Station 23', // top-right
  },

  about: {
    status: 'open to opportunities', // the glowing pill; "" hides it
    location: 'Dhaka, Bangladesh',
    name: 'K. M. Abul Farhad',
    nameHighlight: 'Ibn Alam', // shown in the accent colour
    photo: 'assets/me.png',
    lead: 'I build production LLM apps and autonomous agents, from RAG pipelines to streaming UIs.',
    bio: 'Currently building ConPass OS, an AI engine that automates legal contract workflows. Cut latency 13.6x on a Japanese enterprise AI platform. ICPC Asia-West finalist.',
  },

  experience: {
    title: "Where I've worked",
    items: [
      {
        role: 'Software Engineer II',
        company: 'Brain Station 23',
        logo: 'assets/logos/bs23-mark.svg',
        years: 'Oct 2026 – Present',
        description:
          'Building ConPass OS, an AI-powered engine that connects multiple platforms through a single session so users can run legal contract workflows autonomously.',
      },
      {
        role: 'Software Engineer I',
        company: 'Brain Station 23',
        logo: 'assets/logos/bs23-mark.svg',
        years: 'Jul 2025 – Oct 2026',
        description:
          'Built a Japanese-language RAG pipeline and agent orchestration harness with Qdrant hybrid retrieval and an RBAC-secured agent, cutting latency 13.6x and improving performance by up to 95%.',
      },
      {
        role: 'Software Engineer Trainee',
        company: 'Brain Station 23',
        logo: 'assets/logos/bs23-mark.svg',
        years: 'Mar 2025 – Jun 2025',
        description:
          'Built Django REST APIs with advanced filtering for an enterprise client and optimized database queries, working in Agile sprints with code reviews.',
      },
    ],
  },

  research: {
    title: 'Research',
    items: [
      {
        title: 'Detecting ASD in individuals based on their brain functional connectivity patterns',
        kind: 'Undergraduate thesis',
        venue: 'BRAC University',
        year: '',
        authors: '',
        summary:
          'Most fMRI studies of autism flatten 4D brain scans into 2D correlation matrices, losing information about how brain activity changes over time. This thesis introduces NeuroSeg3D, a preprocessing pipeline that keeps the full 4D voxel data from ABIDE I, and CASD-Net, a CNN with attention that learns spatial and temporal patterns directly from raw fMRI volumes to detect Autism Spectrum Disorder in children and adolescents. CASD-Net reached 93.97% test accuracy and 83.57% average accuracy in 5-fold cross-validation.',
        url: 'https://dspace.bracu.ac.bd/items/40e7282e-dfb4-4011-8816-dca63a2c9eda',
      },
    ],
  },

  stack: {
    title: 'Tools of the trade',
    groups: [
      { label: 'ai', items: ['RAG', 'Hybrid Retrieval', 'Multi-Agent Systems', 'Tool Calling', 'LangChain', 'LangGraph', 'LlamaIndex', 'Harness Engineering'] },
      { label: 'backend', items: ['FastAPI', 'Django', 'REST APIs', 'PostgreSQL', 'Qdrant'] },
      { label: 'frontend', items: ['React', 'TypeScript', 'Vercel AI SDK'] },
      { label: 'languages', items: ['Python', 'TypeScript', 'JavaScript', 'C/C++', 'Java'] },
      { label: 'infra', items: ['Docker', 'Git', 'n8n', 'Azure', 'GCP'] },
    ],
  },

  education: {
    title: 'Where I studied',
    items: [
      {
        institution: 'BRAC University',
        degree: 'B.Sc. in Computer Science',
        years: 'Aug 2020 – Dec 2024',
        logo: 'assets/logos/bracu.svg',
      },
    ],
  },

  arena: {
    title: 'Competitive programming',
    links: [{ label: 'ICPC profile', url: 'https://icpc.global/ICPCID/YCZVIVI4IYK9' }],
    stats: [
      { value: '#69', label: 'ICPC Asia-West Finalist, 2023' },
      { value: '40/223', label: 'ICPC Dhaka Regional 2023 teams' },
      { value: '47/196', label: 'NCPC JU 2023 teams' },
      { value: 'Rank 3', label: 'BRACU CS Spectrum Programming Contest 2023' },
      { value: '700+', label: 'problems solved' },
      { value: '1659', label: 'CodeChef 3-Star max · Codeforces Pupil (max 1235)' },
    ],
  },

  contact: {
    title: "Let's build something",
    highlight: 'remarkable.', // accent colour
    subtitle: 'Open to AI engineering opportunities, technical collaborations, and interesting problems.',
    email: 'abulfarhad.ibnalam@gmail.com',
    links: [
      { label: 'linkedin', url: 'https://www.linkedin.com/in/abulfarhad/' },
    ],
  },
};
