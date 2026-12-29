// ─── Tech Stack Data ──────────────────────────────────────────────────────────
export interface Tech {
  name: string
  category: 'frontend' | 'backend' | 'mobile' | 'ai' | 'ecommerce' | 'devops'
}

export const techStack: Tech[] = [
  // Frontend
  { name: 'React', category: 'frontend' },
  { name: 'Next.js', category: 'frontend' },
  { name: 'TypeScript', category: 'frontend' },
  { name: 'Tailwind CSS', category: 'frontend' },
  { name: 'Framer Motion', category: 'frontend' },
  { name: 'Vite', category: 'frontend' },
  // Backend
  { name: 'Node.js', category: 'backend' },
  { name: 'Python', category: 'backend' },
  { name: 'Express.js', category: 'backend' },
  { name: 'FastAPI', category: 'backend' },
  { name: 'PostgreSQL', category: 'backend' },
  { name: 'Firebase', category: 'backend' },
  // Mobile
  { name: 'Flutter', category: 'mobile' },
  { name: 'React Native', category: 'mobile' },
  // AI & Automation
  { name: 'n8n', category: 'ai' },
  { name: 'OpenAI API', category: 'ai' },
  { name: 'LangChain', category: 'ai' },
  { name: 'WhatsApp API', category: 'ai' },
  // E-Commerce
  { name: 'Shopify', category: 'ecommerce' },
  { name: 'Liquid', category: 'ecommerce' },
  // DevOps
  { name: 'Vercel', category: 'devops' },
  { name: 'Docker', category: 'devops' },
  { name: 'GitHub Actions', category: 'devops' },
  { name: 'Cloudflare', category: 'devops' },
]
