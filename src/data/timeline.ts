// Experience and education, newest first. Facts: 03_Projektit.md and the
// Portfolio_sivu README. Defence Forces: general level only.

export interface TimelineItem {
  period: string;
  title: string;
  kind: 'Education' | 'Experience';
  text: string;
}

export const timeline: TimelineItem[] = [
  {
    period: 'Sep 2026 – Jan 2027',
    title: 'INSA Lyon, France',
    kind: 'Education',
    text: 'Erasmus exchange in the Telecommunications department: operating systems (C on Linux), assembly, signal and image processing, transmission lines and RF, and a research project building a satellite ground station.',
  },
  {
    period: '2026 – present',
    title: 'Vespera',
    kind: 'Experience',
    text: 'One of two developers in a four-person venture. I own the macOS version of an encrypted desktop app.',
  },
  {
    period: '2025 – present',
    title: 'University of Jyväskylä, Finland',
    kind: 'Education',
    text: 'BSc + MSc in Technology Management with a computer science core: programming, computer architecture, networks and operating systems. GPA 4.5/5.',
  },
  {
    period: 'Nov 2024 – Jun 2025',
    title: 'Finnish Defence Forces',
    kind: 'Experience',
    text: 'Military service, trained as a reserve officer. Led a 50-person command post platoon, which an external evaluator rated 4.5/5 in the final field exercise.',
  },
  {
    period: '2021 – present',
    title: 'PC building and sales',
    kind: 'Experience',
    text: 'Built and sold more than 20 custom PCs end to end: sourcing used parts, pricing, assembly and testing. Registered as a sole proprietorship in 2026.',
  },
];
