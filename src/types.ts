export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  type: 'dev' | 'marketing' | 'hybrid';
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
  role: string;
  outcome: string;
  thumbnail: string;
  highlights: string[];
  fullCaseStudy?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  views: number;
  likes: number;
}

export interface Skill {
  name: string;
  category: 'development' | 'marketing';
  subcategory: string;
  level: number; // 0 to 100
  yearsOfExp: number;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  points: string[];
}

export interface Education {
  id: string;
  examName: string;
  institute: string;
  department: string;
  passingYear: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
}


