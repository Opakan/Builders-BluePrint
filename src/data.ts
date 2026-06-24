import { Service, Project, Testimonial, TimelineStep, TeamMember } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'residential',
    title: 'Residential Construction',
    description: 'We construct premium luxury estates, custom smart villas, and high-rise apartment complexes designed for elite contemporary living.',
    iconName: 'Home',
    features: ['Custom architectural integration', 'State-of-the-art smart home prep', 'Sustainable green energy options', 'Premium finishing and woodwork']
  },
  {
    id: 'commercial',
    title: 'Commercial Construction',
    description: 'Delivering world-class corporate headquarters, modern retail plazas, and state-of-the-art shopping complexes that maximize space and visual command.',
    iconName: 'Building2',
    features: ['High-capacity column designs', 'Advanced HVAC & elevator prep', 'LEED-inspired energy efficiency', 'Optimized client traffic layout']
  },
  {
    id: 'renovation',
    title: 'Building Renovation',
    description: 'Breathe new life into vintage or damaged structures. We reinforce aging structural bones while implementing ultra-modern luxury interiors.',
    iconName: 'Hammer',
    features: ['Structural integrity testing', 'Retrofitting modern utilities', 'High-end interior remodeling', 'Historical architecture preservation']
  },
  {
    id: 'project-management',
    title: 'Project Management',
    description: 'End-to-end master planning, cost auditing, material logistics, and site supervision keeping your multimillion-naira assets on schedule.',
    iconName: 'Briefcase',
    features: ['Real-time client progress app', 'Rigorous material cost auditing', 'Subcontractor quality control', 'Strict deadline enforcement']
  },
  {
    id: 'structural-engineering',
    title: 'Structural Engineering',
    description: 'Rigorous calculation of foundation load-bearing tolerances, concrete mix formulations, and structural frameworks to endure for centuries.',
    iconName: 'Ruler',
    features: ['Soil mechanics and testing', 'Deep pile & raft foundation designs', 'Steel framework load calculation', 'Earthquake & wind sway analysis']
  },
  {
    id: 'site-development',
    title: 'Site Development',
    description: 'Transforming raw land with comprehensive grading, storm-water drainage channels, internal estate road works, and electrical grid layouts.',
    iconName: 'HardHat',
    features: ['Topographical land surveying', 'Heavy machinery grading', 'Underground utility ducting', 'Aesthetics estate planning']
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj1',
    title: 'The Pearl Heights Estate',
    category: 'Residential Projects',
    location: 'GRA Phase 1, Ikeja, Lagos',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    year: '2025',
    scale: '₦1.2 Billion',
    client: 'Pearl Housing Cooperative'
  },
  {
    id: 'proj2',
    title: 'Imperial Plaza Complex',
    category: 'Commercial Buildings',
    location: 'Abeokuta Road, Ota, Ogun State',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    year: '2024',
    scale: '₦850 Million',
    client: 'Imperial Holdings PLC'
  },
  {
    id: 'proj3',
    title: 'Zenith Logistics Hub',
    category: 'Industrial Facilities',
    location: 'Agbara Industrial Estate, Ogun State',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    year: '2026',
    scale: '₦2.4 Billion',
    client: 'Zenith Cargo Ltd'
  },
  {
    id: 'proj4',
    title: 'Heritage Villa Restoration',
    category: 'Renovation Projects',
    location: 'Banana Island, Ikoyi, Lagos',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    year: '2025',
    scale: '₦450 Million',
    client: 'The Alao Dynasty Trust'
  },
  {
    id: 'proj5',
    title: 'Rockview Heights Condos',
    category: 'Residential Projects',
    location: 'Ibara, Abeokuta, Ogun State',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    year: '2025',
    scale: '₦980 Million',
    client: 'Rockview Developers Ltd'
  },
  {
    id: 'proj6',
    title: 'The Hub Co-Working Tower',
    category: 'Commercial Buildings',
    location: 'Lekki Phase 1, Lagos State',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    year: '2024',
    scale: '₦1.6 Billion',
    client: 'Venture Capital Nigeria'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 'test1',
    name: 'Chief Adebayo Alao',
    role: 'Chairman & Principal Trustee',
    company: 'The Alao Dynasty Trust',
    content: 'Builders Blueprint exceeded all our expectations during the restoring of our ancestral Ikoyi mansion. Their attention to detailed luxury finishings, concrete reinforcement, and structural integrity makes them the best in Nigeria.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    projectType: 'Heritage Villa Restoration'
  },
  {
    id: 'test2',
    name: 'Dr. Chioma Nnaji',
    role: 'Managing Director',
    company: 'Imperial Holdings PLC',
    content: 'Building a multi-tenant commercial plaza in Ota requires meeting strict regulatory standards. Builders Blueprint handled all documentation, structural safety inspections, and delivered on time without compromising on concrete mix qualities.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    projectType: 'Imperial Plaza Complex'
  },
  {
    id: 'test3',
    name: 'Engr. Segun Adesina',
    role: 'Infrastructure Lead',
    company: 'Ogun State Corporate Investors',
    content: 'Their team operates at international standards. From rafter foundation casting to structural steel erection at Agbara, their engineering precision saved us over 15% in material waste through calculated cost-control methodologies.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    projectType: 'Zenith Logistics Hub'
  }
];

export const PROCESS_STEPS: TimelineStep[] = [
  {
    step: '01',
    title: 'Consultation & Site Visit',
    description: 'We meet with you to review architectural concepts, understand structural load demands, and perform immediate preliminary site topographical assessments.',
    duration: 'Week 1',
    details: [
      'Initial blueprint review',
      'Site soil analysis advice',
      'High-level project budgeting',
      'Client dream board synchronization'
    ]
  },
  {
    step: '02',
    title: 'Detailed Planning & Costing',
    description: 'Our engineering and quantity surveying teams compile a strict, transparent Bill of Quantities (BOQ), complete structural load calculations, and secure permits.',
    duration: 'Week 2 - 4',
    details: [
      'Detailed Bill of Quantities (BOQ)',
      '3D rendering & architectural approval',
      'Liaison with Ogun State regulatory bodies',
      'Material source authentication checks'
    ]
  },
  {
    step: '03',
    title: 'Excavation & Foundations',
    description: 'The physical build commences with grading, rigorous piling or raft concrete casting. Our soil consolidation techniques prevent foundation cracking.',
    duration: 'Month 2 - 3',
    details: [
      'Heavy-machinery topographical leveling',
      'Raft, pile, or strip foundation setup',
      'Anti-damp concrete chemical treatment',
      'Independent soil load verification'
    ]
  },
  {
    step: '04',
    title: 'Superstructure Construction',
    description: 'Slab-by-slab casting of pillars, columns, load-bearing masonry blocks, and roof trusses. Weekly concrete test cubes ensure absolute safety compliance.',
    duration: 'Month 4 - 8',
    details: [
      'Reinforced concrete column frame erection',
      'Premium hollow/solid sandcrete walling',
      'Heavy-duty roof truss fabrication',
      'Mechanical, electrical, & plumbing rough-ins'
    ]
  },
  {
    step: '05',
    title: 'Premium Finishes & Delivery',
    description: 'Plastering, luxurious marble/porcelain tiling, custom POP ceiling moldings, electrical fitting, glazing, and strict safety audits prior to handing over the keys.',
    duration: 'Month 9 - 10',
    details: [
      'POP ceiling and light channel sculpting',
      'Premium Italian porcelain floor laying',
      'Multi-coat protective textured painting',
      'Final safety clearance and key handover'
    ]
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Engr. Babajide Osho',
    role: 'Principal Structural Engineer',
    experience: '18 Years Experience',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'QS. Halimat Adebayo',
    role: 'Chief Quantity Surveyor & Director',
    experience: '12 Years Experience',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Arch. Toyin Shonibare',
    role: 'Senior Project Architect',
    experience: '15 Years Experience',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80'
  }
];
