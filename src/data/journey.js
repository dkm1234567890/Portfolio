// The non-project stops along the river.
//
// Task 5 stitches these together with projects.js into one ordered list:
// about -> activities -> experience -> skills -> [11 projects] -> next
//
// `kind` tells the RiverNode component which body layout to use.

export const journey = [
  {
    id: 'about',
    kind: 'story',
    icon: 'source',           // the spring where the river starts
    title: 'Where this starts',
    subtitle: 'Amrita School of Computing · B.Tech CSE · 2021–2025',
    body: [
      'I studied Computer Science at Amrita School of Computing, and spent most of it drawn to the layer below whatever I was working in. Writing a web app made me want to understand the requests; understanding the requests made me want to watch the packets in Wireshark.',
      'That is roughly the shape of everything downstream: eleven projects that keep moving toward the systems end of the stack — sockets, servers, Linux, load under stress — with a detour into machine learning that stuck.',
    ],
  },

  {
    id: 'activities',
    kind: 'list',
    icon: 'village',
    title: 'Off the coursework',
    subtitle: 'Events, coordination and certifications',
    body: [
      'Script Sentinel - Agentic Cinema: The Blockbuster Hackathon (2026).',
      'RovoSync - hackathon project.',
      'Claude Certified Architect - Foundations (Anthropic, 2026).',
      'Claude 101 completion (Anthropic, 2026).',
      'Public Relations volunteer, Anoka Tech Fest — Amrita Vishwa Vidyapeetham, March 2023.',
      'Student Coordinator, Gokulashtami Celebrations 2023 — received a Certificate of Appreciation for leading the team.',
      'OCI Generative AI Certification — Oracle, October 2024.',
      'BCG Strategy Consulting Virtual Experience.',
      'McKinsey Forward Program — in progress.',
    ],
  },

  {
    id: 'experience',
    kind: 'story',
    icon: 'harbour',
    title: 'Software Engineer - Data Engineering at Bounteous',
    subtitle: 'January 2026 - present',
    body: [
      'I work as a Software Engineer - Data Engineering at Bounteous.',
      'The project in front of me is an attendance management system that our team is building. I handle the attendance reports, and I work across the back end, the models and the front-end UI changes.',
    ],
  },

  {
    id: 'skills',
    kind: 'skills',   // renders skills.js
    icon: 'workshop',
    title: 'What I work with',
    subtitle: 'Grouped by what I have actually shipped with',
  },

  // ---- projects.js gets spliced in here by Task 5 ----

  {
    id: 'next',
    kind: 'story',
    icon: 'lighthouse',
    title: 'Where this is heading',
    subtitle: 'Open to roles',
    body: [
      'I am looking for Data Engineer or AI Engineer roles, with a focus on data pipelines, machine learning and agentic AI.',
    ],
    cta: { label: 'Send me a message', target: '#contact' },
  },
];
