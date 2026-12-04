// Smaller projects and coursework: listed on /projects/, no pages of their own.
// Link only public repositories.

export interface SmallProject {
  title: string;
  line: string;
  meta: string;
  link?: { label: string; href: string };
}

export const coursework: SmallProject[] = [
  {
    title: 'Hack assembler (Nand2Tetris)',
    line: "translates assembly into 16-bit machine code; assembles the course's 27,000-instruction Pong game.",
    meta: 'C#',
  },
  {
    title: 'UDP game server and client',
    line: 'protocol state machines that acknowledge every message, resend rejected ones and stop cleanly on timeouts.',
    meta: 'C#',
    link: { label: 'github.com/jarvimix/pelipalvelin', href: 'https://github.com/jarvimix/pelipalvelin' },
  },
  {
    title: 'Network protocols',
    line: 'HTTP and SMTP clients and an echo server, written directly on sockets.',
    meta: 'C#, grade 5/5',
  },
  {
    title: 'CNN image classifier',
    line: 'LeNet-style network on CIFAR-10.',
    meta: 'PyTorch',
  },
];
