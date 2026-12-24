export type CapabilityCategory =
  | 'Embedded & IoT'
  | 'Electronics'
  | 'Software & Web'
  | 'Tools';

export interface CapabilityItem {
  id: string;
  title: string;
  category: CapabilityCategory;
  description: string;
  tools: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  domain: string;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
}

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  detail: string;
}

export interface ProfileData {
  name: string;
  jobTitle: string;
  tagline: string;
  summary: string;
  location: string;
  availability: string;
  academicStanding: string;
  currentFocus: string;
  phone: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  websiteUrl: string;
  resumeUrl: string;
  portraitUrl: string;
  workspaceUrl: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  aboutQuote: string;
  languages: string;
  certifications: string[];
  capabilities: CapabilityItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
}

export const PORTRAIT_ASSET = '/assets/aistudio/Photo_Ai_3e3849e3.png';
const PREVIOUS_PORTRAIT_ASSET = '/src/assets/images/profile_portrait_1798105848323.jpg';
export const WORKSPACE_ASSET = '/src/assets/images/workspace_studio_1798105847909.jpg';
export const RESUME_ASSET = '/assets/aistudio/Tejas_Mulekar_ATS_Resume_fc5ceff2.pdf';

export const DEFAULT_PROFILE: ProfileData = {
  name: 'Tejas Kailas Mulekar',
  jobTitle: 'Embedded Systems & IoT Engineer',
  tagline:
    'Building real-time hardware prototypes, signal processing workflows, and connected web applications.',
  summary:
    'Electronics and Communication Engineering undergraduate (B.E. 2027, 8.74 CGPA) with hands-on experience in embedded systems, Internet of Things (IoT), signal processing, and full-stack web development.',
  location: 'Pune, Maharashtra',
  availability: 'Seeking Entry-Level Role or Internship',
  academicStanding: 'B.E. 2027 · 8.74 CGPA',
  currentFocus: 'Embedded Systems, IoT & Electronics',
  phone: '+91 9881015094',
  email: 'tejasmulekar112@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/tejas-mulekar-652a0939a/',
  githubUrl: 'https://github.com/tejasmulekar112',
  websiteUrl: '',
  resumeUrl: RESUME_ASSET,
  portraitUrl: PORTRAIT_ASSET,
  workspaceUrl: WORKSPACE_ASSET,
  aboutHeading: 'Bridging hardware sensing with practical software.',
  aboutParagraphs: [
    'I am an Electronics and Communication Engineering undergraduate at K J College of Engineering and Management Research, Pune (SPPU), building on a Diploma in Computer Engineering from Government Polytechnic, Pune and an ITI in Electrician from Akola.',
    'My hands-on work spans ESP32 microcontroller programming, real-time sensor interfacing, Fast Fourier Transform (FFT) vibration analysis, and Python-based web dashboards. I enjoy taking a system from breadboard and PCB prototyping through to live telemetry monitoring in the browser.',
    'I am currently seeking an entry-level role or internship in Embedded Systems, IoT, or Electronics Engineering where I can contribute to dependable hardware-software products.'
  ],
  aboutQuote:
    'Reliable engineering happens where clean circuits, accurate signal analysis, and clear software meet.',
  languages: 'English, Hindi, Marathi',
  certifications: [
    'IoT and Embedded Systems (ESP32 Projects)',
    'Fundamentals of Python',
    'Analog Electronics (Udemy)',
    'Electronic Devices & Circuits'
  ],
  capabilities: [
    {
      id: 'cap-1',
      title: 'Embedded Systems & Hardware',
      category: 'Embedded & IoT',
      description:
        'Programming microcontrollers, interfacing sensors and wireless modules, and assembling functional hardware prototypes for real-time monitoring and automation.',
      tools:
        'ESP32 · Arduino · PIC18F4550 · RFID · ADXL345 Accelerometer · Sensor Interfacing · PCB Prototyping'
    },
    {
      id: 'cap-2',
      title: 'Electronics & Communication',
      category: 'Electronics',
      description:
        'Applying core analog and digital circuit principles alongside wireless communication and frequency-domain vibration analysis for predictive maintenance.',
      tools:
        'Digital Electronics · Analog Electronics · Wireless Communication · Signal Processing (FFT)'
    },
    {
      id: 'cap-3',
      title: 'Programming & Web Development',
      category: 'Software & Web',
      description:
        'Writing firmware in C/C++ and building backend tracking workflows and responsive monitoring interfaces using Python and modern frontend technologies.',
      tools: 'Python · C/C++ · HTML · CSS · JavaScript · Frontend Web Development'
    },
    {
      id: 'cap-4',
      title: 'Tools & Engineering Software',
      category: 'Tools',
      description:
        'Using simulation, signal analysis, version control, and development environments to test, debug, and collaborate efficiently on hardware-software projects.',
      tools: 'MATLAB · Visual Studio Code (VS Code) · Git'
    }
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Early Motor Bearing Fault Detection System (MB-Sense)',
      domain: 'Embedded Systems & IoT',
      summary:
        'Built an industrial predictive maintenance prototype combining ESP32, ADXL345 accelerometer, and FFT frequency analysis to detect early motor bearing wear in real time.'
    },
    {
      id: 'proj-2',
      title: 'RFID-Based Smart Attendance System',
      domain: 'IoT & Hardware Integration',
      summary:
        'Designed and implemented an automated attendance tracking system using ESP32 and RFID modules, improving logging accuracy and eliminating manual entry.'
    },
    {
      id: 'proj-3',
      title: 'Fleet Management Real-Time Vehicle Monitoring System',
      domain: 'IoT & Web Development',
      summary:
        'Engineered a full-stack web application using Python and frontend web technologies to visualize live vehicle telemetry and operational status.'
    }
  ],
  experience: [
    {
      id: 'exp-1',
      period: 'Dec 2025 — Jan 2026',
      role: 'IoT Intern',
      company: 'Zillion Link Private Limited',
      location: 'Pune, Maharashtra',
      summary:
        'Developed MB-Sense, an early motor bearing fault detection system using an ESP32 microcontroller and ADXL345 accelerometer. Implemented Fast Fourier Transform (FFT) signal analysis to monitor real-time vibration frequencies and identify mechanical bearing anomalies.'
    },
    {
      id: 'exp-2',
      period: 'Jun 2023 — Jul 2023',
      role: 'Web Development Intern',
      company: 'Imprenable Automation',
      location: 'Pune, Maharashtra',
      summary:
        'Developed a web-based Fleet Management System for real-time vehicle tracking and fleet status monitoring. Built data visualization dashboards and backend tracking workflows using Python and web technologies.'
    }
  ],
  education: [
    {
      id: 'edu-1',
      period: '2024 — 2027',
      degree: 'B.E. in Electronics and Communication Engineering',
      institution: 'K J College of Engineering and Management Research, Pune (SPPU)',
      detail: 'CGPA: 8.74'
    },
    {
      id: 'edu-2',
      period: '2022 — 2024',
      degree: 'Diploma in Computer Engineering',
      institution: 'Government Polytechnic, Pune (Autonomous)',
      detail: 'Percentage: 69.80%'
    },
    {
      id: 'edu-3',
      period: '2019 — 2021',
      degree: 'ITI in Electrician',
      institution: 'Smt. Kamlabai Deshmukh ITI, Akola (NCVT)',
      detail: 'Percentage: 89.00%'
    },
    {
      id: 'edu-4',
      period: '2018',
      degree: 'Secondary School Certificate (10th)',
      institution: 'Late Jyoti Janolkar Vidyalaya, Akola (State Board)',
      detail: 'Percentage: 68.80%'
    }
  ]
};

const STORAGE_KEY = 'personal_onepage_profile_v2';

export function loadProfile(): ProfileData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<ProfileData>;
    return {
      ...DEFAULT_PROFILE,
      ...parsed,
      aboutParagraphs:
        Array.isArray(parsed.aboutParagraphs) && parsed.aboutParagraphs.length > 0
          ? parsed.aboutParagraphs
          : DEFAULT_PROFILE.aboutParagraphs,
      certifications:
        Array.isArray(parsed.certifications) && parsed.certifications.length > 0
          ? parsed.certifications
          : DEFAULT_PROFILE.certifications,
      capabilities:
        Array.isArray(parsed.capabilities) && parsed.capabilities.length > 0
          ? parsed.capabilities
          : DEFAULT_PROFILE.capabilities,
      projects:
        Array.isArray(parsed.projects) && parsed.projects.length > 0
          ? parsed.projects
          : DEFAULT_PROFILE.projects,
      experience:
        Array.isArray(parsed.experience) && parsed.experience.length > 0
          ? parsed.experience
          : DEFAULT_PROFILE.experience,
      education:
        Array.isArray(parsed.education) && parsed.education.length > 0
          ? parsed.education
          : DEFAULT_PROFILE.education,
      portraitUrl:
        !parsed.portraitUrl || parsed.portraitUrl === PREVIOUS_PORTRAIT_ASSET
          ? DEFAULT_PROFILE.portraitUrl
          : parsed.portraitUrl,
      workspaceUrl: parsed.workspaceUrl || DEFAULT_PROFILE.workspaceUrl,
      resumeUrl: parsed.resumeUrl || DEFAULT_PROFILE.resumeUrl
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile: ProfileData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota or private browsing errors gracefully
  }
}

export function clearSavedProfile(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}
