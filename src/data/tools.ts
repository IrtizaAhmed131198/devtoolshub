import hostingerImg from '@/assets/hostinger.jpg';
import notionImg from '@/assets/notion.jpg';
import canvaImg from '@/assets/canva.jpg';
import perplexityImg from '@/assets/perplexity.jpg';
import cursorImg from '@/assets/cursor.jpg';

export interface Tool {
  id: string;
  name: string;
  description: string;
  category: 'AI' | 'Hosting' | 'Productivity';
  price: string;
  features: string[];
  affiliateUrl: string;
  imageUrl: string;
  isFeatured?: boolean;
}

export const tools: Tool[] = [
  {
    id: 'hostinger',
    name: 'Hostinger',
    description: 'Launch your website in minutes with fast, affordable hosting trusted by developers worldwide. Perfect for beginners and freelancers who want reliable performance without high costs.',
    category: 'Hosting',
    price: 'Starting at $2.99/mo',
    features: ['Free Domain', 'Free SSL', 'Managed WordPress', '24/7 Support'],
    affiliateUrl: 'https://www.hostinger.com/',
    imageUrl: hostingerImg,
    isFeatured: true,
  },
  {
    id: 'notion',
    name: 'Notion',
    description: 'Organize your projects, notes, and tasks in one place. Boost your productivity and manage your development workflow without switching between tools.',
    category: 'Productivity',
    price: 'Free / $8/mo',
    features: ['AI Writing Assistant', 'Project Management', 'Collaborative Workspace'],
    affiliateUrl: 'https://www.notion.so/',
    imageUrl: notionImg,
  },
  {
    id: 'canva',
    name: 'Canva',
    description: 'Design professional graphics, UI mockups, and social media content in minutes using AI-powered tools — no design skills needed.',
    category: 'AI',
    price: 'Free / $12.99/mo',
    features: ['Magic Studio AI', 'Thousands of Templates', 'Easy Drag & Drop'],
    affiliateUrl: 'https://www.canva.com/',
    imageUrl: canvaImg,
  },
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    description: 'Get instant answers with sources and speed up your debugging, research, and learning process as a developer.',
    category: 'AI',
    price: 'Free / $20/mo',
    features: ['Real-time Search', 'Source Citations', 'Pro Models (GPT-4, Claude 3)'],
    affiliateUrl: 'https://www.perplexity.ai/',
    imageUrl: perplexityImg,
    isFeatured: true,
  },
  {
    id: 'cursor',
    name: 'Cursor',
    description: 'Write, edit, and fix code faster using an AI-powered code editor built to boost your development speed and efficiency.',
    category: 'Productivity',
    price: 'Free / $20/mo',
    features: ['AI Code Completion', 'Chat with Codebase', 'Auto-fix Errors'],
    affiliateUrl: 'https://www.cursor.com/',
    imageUrl: cursorImg,
    isFeatured: true,
  }
];
