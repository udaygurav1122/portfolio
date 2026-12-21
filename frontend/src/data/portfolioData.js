function getAutoExperience(startYear, startMonthIndex) {
  const now = new Date();
  const totalMonths = Math.max(
    1,
    (now.getFullYear() - startYear) * 12 + (now.getMonth() - startMonthIndex)
  );
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const yearPart = years > 0 ? `${years} yr${years > 1 ? "s" : ""}` : "";
  const monthPart = months > 0 ? `${months} mo${months > 1 ? "s" : ""}` : "";
  const formatted = [yearPart, monthPart].filter(Boolean).join(" ") || "1 mo";

  return {
    totalMonths,
    years,
    months,
    formatted,
  };
}

const base = import.meta.env.BASE_URL;
const asset = (p) => `${base}${p.replace(/^\//, "")}`;

// Automatically increments every month from Nov 2024
export const currentExperience = getAutoExperience(2024, 10);

export const personalInfo = {
  brand: "Gurav's",
  name: "Uday Gurav",
  shortName: "UG",
  roles: [
    "Full Stack Developer",
    "React.js & Django Engineer",
    "REST API & JWT Architect",
    "3D Web & UI Developer",
  ],
  tagline:
    "Results-driven Full Stack Developer with 2+ years of experience building scalable React.js, Django, and REST API applications—including a 15+ module School Management System and HRMS platform.",
  aboutBio:
    "I am Uday Gurav, a Full Stack Developer based in Bengaluru, India, with 2+ years of experience building scalable full-stack web applications using React.js, Django, Python, Java, and MySQL. Currently working at NewTechSpot Technology and Electro Services, I have delivered a comprehensive 15+ module School Management System, an HRMS platform with JWT authentication, and multiple production corporate websites.",
  birthday: "03 Mar 2000",
  location: "Bengaluru, India",
  email: "udayagurav@gmail.com",
  phone: "+91 7483634412",
  degree: "B.E. Mechanical Engineering (BGMIT, Mudhol)",
  availability: "Full Stack Developer @ NewTechSpot",
  linkedin: "https://www.linkedin.com/in/uday-gurav-2ab25a272/",
  facebook: "https://www.facebook.com/",
  instagram: "https://www.instagram.com/cl_me_developer/",
  heroImage: asset("images/uday-profile.jpg"),
  heroImageAlt: asset("images/uday-profile-alt.jpg"),
};

export const stats = [
  { label: "Experience", value: currentExperience.formatted },
  { label: "ERP Modules", value: "15+" },
  { label: "Live Projects", value: "7+" },
  { label: "Core Stack", value: "React / Django" },
];

export const skills = [
  { name: "React.js & Component Architecture", level: 95, category: "Frontend" },
  { name: "JavaScript (ES6+) & TypeScript", level: 92, category: "Frontend" },
  { name: "HTML5, CSS3 & Bootstrap", level: 96, category: "Frontend" },
  { name: "Python & Django Framework", level: 95, category: "Backend" },
  { name: "RESTful APIs & JWT Authentication", level: 93, category: "Backend" },
  { name: "Celery & Redis Task Queues", level: 84, category: "Backend" },
  { name: "Java Programming", level: 90, category: "Backend" },
  { name: "MySQL Relational Databases", level: 88, category: "Tools & DB" },
  { name: "Git, GitHub & Postman", level: 92, category: "Tools & DB" },
  { name: "AWS (Basics), Vite & VS Code", level: 82, category: "Tools & DB" },
];

export const experiences = [
  {
    period: `Nov 2024 — Present (${currentExperience.formatted})`,
    role: "Full Stack Developer",
    company: "NewTechSpot Technology and Electro Services",
    location: "Bengaluru, India",
    highlights: [
      "Designed & developed a 15+ module School Management System using React.js, Django REST APIs, JWT Authentication, Axios, and Bootstrap across Academics, Finance, HR, Transport, Hostel, and Library.",
      "Developing a full-featured HRMS platform covering JWT login/refresh, Employee onboarding, Attendance & Leave approvals, and Payroll generation.",
      "Built and deployed responsive corporate websites for NewTechSpot, Shakthi Tools & Engineering, and Gamyatha Marketing Services using React.js, Vite, and Bootstrap.",
    ],
  },
  {
    period: "2023 — 2024",
    role: "Full Stack Development Trainee",
    company: "JSpiders, Rajajinagar",
    location: "Bengaluru, India",
    highlights: [
      "Successfully completed the Full Stack Development course with certification.",
      "Gained hands-on expertise in Java, SQL, HTML5, CSS3, JavaScript, and full-stack application architecture.",
    ],
  },
];

export const education = [
  {
    period: "2019 — 2023",
    degree: "Bachelor of Engineering (B.E.)",
    field: "Mechanical Engineering",
    institution: "Biluru Gurubasaveshwara Mahaswamiji Institute of Technology (BGMIT), Mudhol",
    university: "Visvesvaraya Technological University (VTU)",
  },
  {
    period: "2017 — 2019",
    degree: "Pre-University Certificate (PUC)",
    field: "Science",
    institution: "Padmavati Science PU College, Hosur-Rabakavi",
    university: "Karnataka Pre-University Board",
  },
  {
    period: "2016 — 2017",
    degree: "SSLC (10th Grade)",
    field: "Secondary Education",
    institution: "BHS Gnana Gurukula Premises, Belagali",
    university: "Karnataka Secondary Education Board",
  },
];

export const services = [
  {
    id: "fullstack",
    icon: "Layers",
    title: "Fullstack React & Django Apps",
    description:
      "End-to-end scalable web platforms powered by React.js, Django REST Framework, JWT Authentication, and MySQL.",
  },
  {
    id: "erp-hrms",
    icon: "Server",
    title: "ERP & HRMS Platforms",
    description:
      "Multi-module enterprise systems for school operations, payroll, attendance, leave workflows, and role-based access.",
  },
  {
    id: "frontend-3d",
    icon: "Box",
    title: "Responsive & 3D Web UI",
    description:
      "Mobile-first React.js, Bootstrap, and Three.js interfaces engineered for speed, accessibility, and visual polish.",
  },
  {
    id: "corporate",
    icon: "ShoppingBag",
    title: "Corporate & Product Websites",
    description:
      "High-converting multi-page company websites with dynamic product catalogs, Google Maps, and validated contact forms.",
  },
  {
    id: "api-security",
    icon: "Palette",
    title: "REST APIs & Celery/Redis",
    description:
      "Clean API design with Axios integration, background task processing using Celery & Redis, and SMTP automation.",
  },
  {
    id: "database",
    icon: "Database",
    title: "MySQL Database Architecture",
    description:
      "Normalized schema design, query optimization, and reliable data persistence for multi-domain web applications.",
  },
];

export const projects = [
  {
    id: 1,
    title: "School Management System",
    category: "Fullstack ERP • React.js + Django + JWT",
    image: asset("images/portfolio/school-management.jpg"),
    description:
      "Comprehensive web-based ERP covering 15+ modules across People Management, Academics, Fee & Payroll, Transport, Hostel, Library, Events, and Alumni with Django REST APIs and Axios.",
    tags: ["React.js", "Django", "REST API", "JWT", "Bootstrap"],
  },
  {
    id: 2,
    title: "HRMS — Human Resource Management System",
    category: "Fullstack • React.js + Django + JWT",
    image: asset("images/portfolio/hrms-portal.jpg"),
    description:
      "Full-featured HR platform automating employee onboarding, daily attendance & leave approvals, salary structure & payslip generation, and protected JWT routes.",
    tags: ["React.js", "Django", "JWT Auth", "Bootstrap", "MySQL"],
  },
  {
    id: 3,
    title: "Real-Time Speech to Text App",
    category: "Web App • Live on Vercel",
    image: asset("images/portfolio/speech-to-text.jpg"),
    liveUrl: "https://speech-to-text-drab.vercel.app/",
    description:
      "Browser-based speech recognition web application that transcribes spoken audio into clean, editable text in real time with one-click copy and controls.",
    tags: ["React.js", "Web Speech API", "JavaScript", "Vercel"],
  },
  {
    id: 4,
    title: "Food Delivery Web Application",
    category: "Frontend • Live on GitHub Pages",
    image: asset("images/portfolio/food-delivery.jpg"),
    liveUrl: "https://udaygurav1122.github.io/food-delievey/",
    description:
      "Interactive food ordering and delivery web application with responsive menu browsing, cart workflow, and clean modern UI.",
    tags: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
  },
  {
    id: 5,
    title: "NewTechSpot Company Website",
    category: "Corporate Web • React.js + Vite + Bootstrap",
    image: asset("images/portfolio/newtechspot.jpg"),
    liveUrl: "https://newtechspot.in/",
    description:
      "Responsive multi-page company website for NewTechSpot Technology and Electro Services featuring About, Services, Careers, Contact Us, Google Maps, and CSS animations.",
    tags: ["React.js", "Vite", "Bootstrap", "Google Maps"],
  },
  {
    id: 6,
    title: "Shakthi Tools & Engineering Website",
    category: "Corporate Web • React.js + Bootstrap",
    image: asset("images/portfolio/shakthi-tools.jpg"),
    liveUrl: "https://shakthitools.com/",
    description:
      "Official corporate website for a precision tooling and cutting tools manufacturer with dynamic product listings, service sections, and contact forms.",
    tags: ["React.js", "Bootstrap", "JavaScript", "Responsive UI"],
  },
  {
    id: 7,
    title: "Gamyatha Marketing Services Website",
    category: "Corporate Web • React.js + Bootstrap",
    image: asset("images/portfolio/gamyatha-marketing.jpg"),
    liveUrl: "https://gamyatha.com/",
    description:
      "Official multi-page website showcasing high-performance tungsten carbide cutting tools, wear parts, and grinding wheels with optimized load performance.",
    tags: ["React.js", "Bootstrap", "JavaScript", "UI/UX"],
  },
];
