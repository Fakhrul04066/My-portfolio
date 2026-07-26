export const portfolioData = {
  personal: {
    name: 'MD Fakhrul Hasan',
    initials: 'FH',
    title: 'Computer Science & Engineering Student | Aspiring Software Engineer',
    location: 'Chattogram, Bangladesh',
    email: 'u2204066@student.cuet.ac.bd',
    phone: '+880 1857-490036',
    graduationYear: '2027',
    
    university: 'Chittagong University of Engineering & Technology',
    availability: 'Open to internships and entry-level opportunities',
    summary:
      'Computer Science & Engineering student at CUET. I enjoy solving programming problems, building web and mobile applications, and developing backend systems with databases. I am seeking software engineering internships and entry-level opportunities where I can contribute, learn quickly, and build reliable, user-focused products.',
  },
  socialLinks: {
    github: 'https://github.com/Fakhrul04066',
    linkedin: 'https://www.linkedin.com/in/md-fakhrul-hasan-412845406/',
    codeforces: 'https://codeforces.com/profile/No_Code_02',
    leetcode: 'https://leetcode.com/u/Fakhrul066/',
    codechef: 'https://www.codechef.com/users/artists_66',
  },
  assets: {
    profileImage: '/profile.png',
    cv: '/MD_Fakhrul_Hasan_CV.pdf',
  },
  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'problem-solving', label: 'Problem Solving' },
    { id: 'contact', label: 'Contact' },
  ],
  education: {
    degree: 'B.Sc. in Computer Science & Engineering',
    institution: 'Chittagong University of Engineering & Technology (CUET)',
    location: 'Chattogram, Bangladesh',
    expectedGraduation: '2027',
    
    coursework: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Software Engineering',
    ],
  },
  skills: {
    programming: ['C++', 'C#', 'Dart', 'Python — Basic', 'Bash / Shell Script'],
    webAndBackend: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js'],
    mobile: ['Flutter'],
    database: ['MySQL'],
    tools: ['Git', 'GitHub', 'Visual Studio Code', 'Android Studio'],
    coreKnowledge: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Software Engineering',
    ],
  },
  projects: [
    {
      title: 'CUET DSW Service Website',
      description:
        'Developed a web platform for the CUET Directorate of Students’ Welfare. The platform supports student-facing administrative workflows and provides centralized access to service information.',
      technologies: ['JavaScript', 'Node.js', 'Express.js', 'MySQL'],
      features: [
        'Complaint-related workflows',
        'Hall-transfer request workflows',
        'Certificate-related services',
        'Backend and database integration',
        'Student-focused service management',
      ],
      repositoryUrl: 'REPLACE_WITH_CUET_DSW_WEBSITE_REPOSITORY_URL',
      liveUrl: 'REPLACE_WITH_CUET_DSW_WEBSITE_LIVE_URL',
      accent: 'from-cyan-500/20 to-blue-600/20',
    },
    {
      title: 'CUET DSW Mobile Application',
      description:
        'Built a Flutter mobile application for CUET students with authentication, responsive interfaces, navigation, and service-oriented workflows.',
      technologies: ['Flutter', 'Dart', 'Node.js', 'Express.js', 'MySQL'],
      features: [
        'User authentication',
        'Complaint submission and management',
        'Hall-transfer requests',
        'Certificate-related services',
        'Responsive mobile interface',
        'Backend API integration',
      ],
      repositoryUrl: 'REPLACE_WITH_CUET_DSW_APP_REPOSITORY_URL',
      liveUrl: 'REPLACE_WITH_CUET_DSW_APP_DEMO_URL',
      accent: 'from-violet-500/20 to-indigo-600/20',
    },
    {
      title: 'Super Shop Management System',
      description:
        'Developed a terminal-based super shop management system using shell scripting. The project applies structured menus, conditional logic, loops, functions, and file-based data handling.',
      technologies: ['Bash', 'Shell Script'],
      features: [
        'Command-line interface',
        'Structured menus',
        'Repeatable shop-management operations',
        'File-based data storage',
        'Modular shell functions',
      ],
      repositoryUrl: 'https://github.com/Fakhrul04066/Super_Shop_Management',
      liveUrl: '',
      accent: 'from-emerald-500/20 to-teal-600/20',
    },
  ],
  problemSolving: {
    title: 'Problem Solving',
    subtitle: 'Competitive Programming',
    description:
      'I actively practice programming problems and enjoy sharpening my problem-solving skills through contests and daily challenges.',
    topics: ['Binary search', 'Two pointers', 'Sliding window', 'Trees', 'Graphs', 'General data structures and algorithms'],
    platforms: [
      {
        name: 'Codeforces',
        shortName: 'CF',
        link: 'https://codeforces.com/profile/No_Code_02',
        description: 'Practice contests and algorithmic problem solving.',
      },
      {
        name: 'LeetCode',
        shortName: 'LC',
        link: 'https://leetcode.com/u/Fakhrul066/',
        description: 'Daily problem practice and interview-style challenges.',
      },
      {
        name: 'CodeChef',
        shortName: 'CC',
        link: 'https://www.codechef.com/users/artists_66',
        description: 'Competitive programming and algorithmic contests.',
      },
    ],
  },
  languages: [
    { name: 'Bengali', level: 'Native' },
    { name: 'English', level: 'Professional Working Proficiency' },
  ],
}
