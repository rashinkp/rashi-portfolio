export const skillGroups = [
  { title: 'Design & AI tools', skills: ['Codex', 'Cursor', 'Claude', 'Figma'] },
  { title: 'Frontend', skills: ['JavaScript', 'TypeScript', 'React', 'Next.js'] },
  { title: 'Backend & data', skills: ['Node.js', 'Express', 'NestJS', 'PostgreSQL', 'MySQL', 'Supabase'] },
  { title: 'AI & integrations', skills: ['Gemini', 'Langfuse', 'Recall.ai', 'WhatsApp API', 'Razorpay', 'Stripe', 'Google APIs', 'Microsoft Calendar'] },
  { title: 'Testing & insights', skills: ['Sentry', 'PostHog', 'Vitest', 'Playwright'] },
  { title: 'Deploy & workflow', skills: ['AWS', 'OCI', 'Cloudflare', 'Railway', 'Vercel', 'Docker', 'Git', 'GitHub Actions'] },
]

export const featuredProjects = [
  {
    name: 'focusebuddy',
    type: 'Focus & wellness companion',
    description:
      'Focused work sessions, water tracking, and movement breaks, with activity stored on your device.',
    highlights: ['Timestamp-based timers with refresh recovery', 'Date-range history and coordinated browser tabs', 'Keyboard-friendly controls and reduced-motion support'],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vitest'],
    image: '/projects/focusebuddy-preview.webp',
    imageWidth: 960,
    imageHeight: 667,
    imageAlt: 'focusebuddy dashboard with a work session timer, water tracking, and daily activity',
    live: 'https://focusebuddy.vercel.app/',
    demoAvailable: false,
    github: 'https://github.com/rashinkp/focusebuddy',
  },
  {
    name: 'ByWay',
    type: 'Learning platform',
    description:
      'Courses, tutor tools, payments, and certificates in one learning platform.',
    highlights: ['Multi-role workflows with OAuth sign-in', 'Course purchases with Stripe payments', 'Live chat and notifications with Socket.IO'],
    stack: ['Next.js', 'TypeScript', 'Stripe', 'Socket.IO', 'Docker'],
    image: '/projects/byway-preview.webp',
    imageWidth: 960,
    imageHeight: 553,
    imageAlt: 'ByWay learning platform landing page',
    live: 'https://byway-3yj3.onrender.com/',
    demoAvailable: false,
    github: 'https://github.com/rashinkp/byway',
  },
  {
    name: 'Mobilify',
    type: 'E-commerce platform',
    description:
      'An electronics store with payments, wallets, and order management.',
    highlights: ['Checkout, wallet, and refund workflows', 'Inventory and order management', 'Live stock updates across the storefront'],
    stack: ['React', 'Node.js', 'MongoDB', 'Razorpay', 'AWS'],
    image: '/projects/mobilify-preview.webp',
    imageWidth: 960,
    imageHeight: 540,
    imageAlt: 'Mobilify electronics storefront landing page',
    live: 'https://mobilify-two.vercel.app/',
    demoAvailable: false,
    github: 'https://github.com/rashinkp/mobilify',
  },
]

export const additionalProjects = [
  {
    name: 'LinkUp',
    description:
      'Real-time messaging and online presence.',
    github: 'https://github.com/rashinkp/linkup',
  },
  {
    name: 'Delivery Management',
    description:
      'Vendor, inventory, and delivery workflows.',
    github: 'https://github.com/rashinkp/Delivery-Management',
  },
  {
    name: 'Aadhaar OCR',
    description:
      'Document validation and detail extraction.',
    github: 'https://github.com/rashinkp/adhaar-ocr',
  },
  {
    name: 'Student Management',
    description:
      'Student records and attendance tracking.',
    github: 'https://github.com/rashinkp/Student-Management-System',
  },
]

