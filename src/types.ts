export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // reference to Lucide-react icon name
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  image: string;
  year: string;
  scale: string;
  client: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
  projectType: string;
}

export interface TeamMember {
  name: string;
  role: string;
  experience: string;
  image: string;
}

export interface TimelineStep {
  step: string;
  title: string;
  description: string;
  duration: string;
  details: string[];
}
