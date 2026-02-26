// Navigation items
export const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'Publications', href: '#publications' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
];

// Personal info
export const personalInfo = {
  name: 'Your Name',
  firstName: 'Your',
  lastName: 'Name',
  title: 'Research Assistant | PhD Applicant',
  tagline: 'Mechanical Engineering Researcher',
  email: 'your.email@example.com',
  phone: '+880 1XXX-XXXXXX',
  location: 'Dhaka, Bangladesh',
  university: 'Bangladesh University of Engineering and Technology (BUET)',
  department: 'Research and Innovation Centre for Science and Engineering (RISE)',
  bio: `I am a Mechanical Engineering graduate from BUET, currently working as a Research Assistant 
        at RISE. My research focuses on Computational Fluid Dynamics, with applications in aerospace 
        engineering and biomedical devices. I am preparing for PhD applications in Aerospace/Mechanical 
        Engineering at US universities for Fall 2026.`,
  shortBio: `Passionate about bridging computational methods with real-world engineering challenges. 
             Specializing in CFD simulation, machine learning applications, and embedded systems development.`,
  researchInterests: [
    'Computational Fluid Dynamics (CFD)',
    'Aerodynamics & Dynamic Stall Analysis',
    'Machine Learning for Engineering',
    'Biomedical Devices',
    'Wearable Technology',
    'Robotics Hardware Development',
  ],
  socialLinks: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    googleScholar: 'https://scholar.google.com/citations?user=XXXXXXX',
    researchGate: 'https://www.researchgate.net/profile/Your-Name',
    twitter: 'https://twitter.com/yourusername',
    email: 'mailto:your.email@example.com',
  },
};

// Stats for hero section
export const stats = [
  { label: 'Publications', value: 2, suffix: '+' },
  { label: 'Projects', value: 15, suffix: '+' },
  { label: 'Years Research', value: 2, suffix: '+' },
  { label: 'Conferences', value: 3, suffix: '' },
];

// Skills data organized by category
export const skillCategories = [
  {
    id: 'research',
    title: 'Research & Simulation',
    icon: 'research',
    skills: [
      { name: 'Computational Fluid Dynamics', level: 90 },
      { name: 'ANSYS Fluent', level: 85 },
      { name: 'SolidWorks', level: 80 },
      { name: 'MATLAB', level: 85 },
      { name: 'Finite Element Analysis', level: 75 },
      { name: 'Technical Writing', level: 85 },
    ],
  },
  {
    id: 'programming',
    title: 'Programming & ML',
    icon: 'code',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'Machine Learning', level: 80 },
      { name: 'Deep Learning', level: 75 },
      { name: 'C/C++', level: 70 },
      { name: 'Data Analysis', level: 85 },
      { name: 'Computer Vision', level: 70 },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    icon: 'web',
    skills: [
      { name: 'React / Next.js', level: 85 },
      { name: 'Node.js / Express', level: 80 },
      { name: 'TypeScript', level: 75 },
      { name: 'MongoDB', level: 75 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'REST APIs', level: 80 },
    ],
  },
  {
    id: 'hardware',
    title: 'Hardware & Embedded',
    icon: 'hardware',
    skills: [
      { name: 'ESP32 / Arduino', level: 85 },
      { name: 'Sensor Integration', level: 80 },
      { name: 'Motor Control', level: 75 },
      { name: 'PCB Design', level: 60 },
      { name: 'IoT Systems', level: 75 },
      { name: 'Robotics', level: 70 },
    ],
  },
];

// Technology icons for skills visualization
export const techStack = [
  { name: 'Python', icon: '/icons/python.svg' },
  { name: 'React', icon: '/icons/react.svg' },
  { name: 'Next.js', icon: '/icons/nextjs.svg' },
  { name: 'Node.js', icon: '/icons/nodejs.svg' },
  { name: 'TypeScript', icon: '/icons/typescript.svg' },
  { name: 'MongoDB', icon: '/icons/mongodb.svg' },
  { name: 'TensorFlow', icon: '/icons/tensorflow.svg' },
  { name: 'MATLAB', icon: '/icons/matlab.svg' },
];

// Projects data
export const projects = [
  {
    id: 1,
    title: 'Dynamic Stall Analysis of NACA 2412 Airfoil',
    category: 'Research',
    description: 'Comprehensive CFD analysis of dynamic stall characteristics using ANSYS Fluent. Investigating 2D validation and 3D finite wing studies across different aspect ratios for journal publication.',
    longDescription: `This research project focuses on understanding the complex aerodynamic phenomenon of dynamic stall 
                      on NACA 2412 airfoils. Using advanced CFD techniques with different turbulence models (SST k-ω, 
                      Transition SST), we analyze both steady-state and unsteady characteristics. The study includes 
                      validation against experimental data and extends to 3D finite wing analysis.`,
    image: '/images/projects/cfd-airfoil.jpg',
    technologies: ['ANSYS Fluent', 'MATLAB', 'Python', 'LaTeX'],
    links: {
      github: '#',
      live: '#',
      paper: '#',
    },
    featured: true,
    status: 'In Progress',
    date: '2024 - Present',
  },
  {
    id: 2,
    title: 'Bengali Speech Recognition with Whisper',
    category: 'Machine Learning',
    description: 'Fine-tuning OpenAI Whisper model using LoRA techniques for Bengali speech recognition. Optimizing for GPU memory constraints while maintaining model performance.',
    longDescription: `Developing an optimized Bengali speech recognition system by fine-tuning the Whisper model 
                      with Low-Rank Adaptation (LoRA) techniques. The project addresses GPU memory limitations 
                      while achieving competitive word error rates on Bengali speech datasets.`,
    image: '/images/projects/speech-recognition.jpg',
    technologies: ['PyTorch', 'Hugging Face', 'Whisper', 'LoRA', 'Python'],
    links: {
      github: '#',
      kaggle: '#',
    },
    featured: true,
    status: 'Completed',
    date: '2024',
  },
  {
    id: 3,
    title: 'EV Autorickshaw Development - Trichokro',
    category: 'Hardware',
    description: 'Contributing to electric vehicle development for an EV autorickshaw startup, focusing on embedded systems and motor control.',
    longDescription: `Part of the Trichokro team developing electric autorickshaws for sustainable urban transportation 
                      in Bangladesh. Responsibilities include embedded systems programming, sensor integration, 
                      and motor control system optimization.`,
    image: '/images/projects/ev-rickshaw.jpg',
    technologies: ['ESP32', 'Motor Controllers', 'CAN Bus', 'Embedded C'],
    links: {
      website: '#',
    },
    featured: true,
    status: 'Ongoing',
    date: '2023 - Present',
  },
  {
    id: 4,
    title: 'Breast Cancer Risk Prediction',
    category: 'Machine Learning',
    description: 'Deep learning model for breast cancer risk assessment using medical imaging and patient data with interpretable AI techniques.',
    image: '/images/projects/medical-ml.jpg',
    technologies: ['TensorFlow', 'Keras', 'Python', 'Medical Imaging'],
    links: {
      github: '#',
    },
    featured: false,
    status: 'Completed',
    date: '2024',
  },
  {
    id: 5,
    title: 'Network Intrusion Detection System',
    category: 'Machine Learning',
    description: 'Machine learning-based system for detecting network intrusions and anomalies using ensemble methods.',
    image: '/images/projects/network-security.jpg',
    technologies: ['Python', 'Scikit-learn', 'XGBoost', 'Network Analysis'],
    links: {
      github: '#',
    },
    featured: false,
    status: 'Completed',
    date: '2024',
  },
  {
    id: 6,
    title: 'IoT-based Environmental Monitoring',
    category: 'Hardware',
    description: 'Wireless sensor network for environmental monitoring using ESP32 microcontrollers and cloud integration.',
    image: '/images/projects/iot-monitoring.jpg',
    technologies: ['ESP32', 'MQTT', 'Node.js', 'React', 'MongoDB'],
    links: {
      github: '#',
    },
    featured: false,
    status: 'Completed',
    date: '2023',
  },
];

// Services data
export const services = [
  {
    id: 1,
    title: 'CFD Consulting',
    description: 'Professional computational fluid dynamics analysis for aerodynamics, heat transfer, and fluid flow problems.',
    icon: 'simulation',
    features: [
      'Aerodynamic analysis',
      'Heat transfer simulation',
      'Turbulence modeling',
      'Mesh optimization',
    ],
  },
  {
    id: 2,
    title: 'Web Development',
    description: 'Full-stack web application development using modern technologies and best practices.',
    icon: 'web',
    features: [
      'React/Next.js applications',
      'Node.js backend services',
      'Database design',
      'API development',
    ],
  },
  {
    id: 3,
    title: 'ML Solutions',
    description: 'Machine learning model development and deployment for various engineering and business applications.',
    icon: 'ai',
    features: [
      'Custom ML models',
      'Data analysis',
      'Model optimization',
      'Production deployment',
    ],
  },
  {
    id: 4,
    title: 'Embedded Systems',
    description: 'Hardware prototyping and embedded systems development for IoT and robotics applications.',
    icon: 'hardware',
    features: [
      'ESP32/Arduino programming',
      'Sensor integration',
      'Motor control',
      'IoT solutions',
    ],
  },
];

// Publications data
export const publications = [
  {
    id: 1,
    title: 'Dynamic Stall Analysis of NACA 2412 Airfoil Using CFD: A Comparative Study of Turbulence Models',
    authors: ['Your Name', 'Co-author Name', 'Supervisor Name'],
    journal: 'Computers & Fluids',
    year: '2025',
    status: 'Under Preparation',
    abstract: `This paper presents a comprehensive computational fluid dynamics study of dynamic stall 
               characteristics on NACA 2412 airfoils. Multiple turbulence models are compared including 
               SST k-ω and Transition SST models. The study validates 2D simulations against experimental 
               data and extends the analysis to 3D finite wings with varying aspect ratios.`,
    keywords: ['CFD', 'Dynamic Stall', 'NACA 2412', 'Turbulence Modeling', 'Aerodynamics'],
    doi: '',
    links: {
      pdf: '#',
      preprint: '#',
    },
    type: 'journal',
  },
  {
    id: 2,
    title: 'Machine Learning Approaches for Bengali Speech Recognition: A Comparative Analysis',
    authors: ['Your Name', 'Team Member'],
    journal: 'Conference Proceedings',
    year: '2024',
    status: 'Published',
    abstract: `This work presents a comparative study of machine learning approaches for Bengali speech 
               recognition, with focus on fine-tuning large pre-trained models using parameter-efficient 
               techniques like LoRA.`,
    keywords: ['Speech Recognition', 'Bengali', 'Whisper', 'LoRA', 'Fine-tuning'],
    doi: '10.xxxx/xxxxx',
    links: {
      pdf: '#',
      code: '#',
    },
    type: 'conference',
  },
];

// Blog posts data
export const blogPosts = [
  {
    id: 1,
    title: 'Understanding Dynamic Stall: From Physics to CFD Simulation',
    slug: 'understanding-dynamic-stall',
    excerpt: 'A comprehensive guide to dynamic stall phenomenon and how to accurately simulate it using CFD tools.',
    content: '',
    coverImage: '/images/blog/dynamic-stall.jpg',
    date: '2024-12-15',
    readTime: '12 min read',
    tags: ['CFD', 'Aerodynamics', 'Research'],
    featured: true,
  },
  {
    id: 2,
    title: 'Fine-tuning Whisper for Low-Resource Languages',
    slug: 'finetuning-whisper-low-resource',
    excerpt: 'How to efficiently fine-tune OpenAI Whisper model for languages with limited training data.',
    content: '',
    coverImage: '/images/blog/whisper-finetuning.jpg',
    date: '2024-11-20',
    readTime: '8 min read',
    tags: ['Machine Learning', 'NLP', 'Tutorial'],
    featured: true,
  },
  {
    id: 3,
    title: 'Building IoT Systems with ESP32: A Practical Guide',
    slug: 'esp32-iot-guide',
    excerpt: 'Step-by-step guide to building robust IoT systems using ESP32 microcontrollers.',
    content: '',
    coverImage: '/images/blog/esp32-iot.jpg',
    date: '2024-10-05',
    readTime: '15 min read',
    tags: ['ESP32', 'IoT', 'Hardware'],
    featured: false,
  },
];

// Experience/Education timeline
export const timeline = [
  {
    id: 1,
    type: 'work',
    title: 'Research Assistant',
    organization: 'RISE, BUET',
    location: 'Dhaka, Bangladesh',
    date: '2024 - Present',
    description: 'Conducting research in CFD simulation and aerodynamics. Working on dynamic stall analysis of airfoils for journal publication.',
    current: true,
  },
  {
    id: 2,
    type: 'work',
    title: 'Hardware Developer',
    organization: 'Trichokro (EV Startup)',
    location: 'Dhaka, Bangladesh',
    date: '2023 - Present',
    description: 'Contributing to EV autorickshaw development with focus on embedded systems and motor control.',
    current: true,
  },
  {
    id: 3,
    type: 'education',
    title: 'B.Sc. in Mechanical Engineering',
    organization: 'BUET',
    location: 'Dhaka, Bangladesh',
    date: '2019 - 2024',
    description: 'Graduated with focus on thermofluids and computational methods. Active in robotics club and research projects.',
    current: false,
  },
];

// Testimonials (if any)
export const testimonials = [
  {
    id: 1,
    name: 'Professor Name',
    title: 'Research Supervisor, BUET',
    image: '/images/testimonials/professor.jpg',
    quote: 'An exceptional researcher with strong analytical skills and dedication to understanding complex engineering phenomena.',
  },
];

// Contact form fields
export const contactFields = [
  { name: 'name', label: 'Full Name', type: 'text', required: true },
  { name: 'email', label: 'Email Address', type: 'email', required: true },
  { name: 'subject', label: 'Subject', type: 'text', required: true },
  { name: 'message', label: 'Message', type: 'textarea', required: true },
];
