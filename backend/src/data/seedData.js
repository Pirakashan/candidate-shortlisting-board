const candidates = [
  {
    id: 1,
    name: "Nimal",
    role: "Full Stack Intern",
    skills: ["React", "Node.js", "MongoDB", "REST APIs"],
    experienceLevel: "Intern",
    status: "APPLIED",
    email: "nimal@gmail.com",
    phone: "+41 234-567-890",
    appliedDate: "2024-01-15",
    notes: []
  },
  {
    id: 2,
    name: "Ravi Mohan",
    role: "Backend Developer",
    skills: ["Laravel", "PHP", "MySQL", "Docker"],
    experienceLevel: "Junior",
    status: "SHORTLISTED",
    email: "ravimohan@gmail.com",
    phone: "+1 234-567-8902",
    appliedDate: "2024-01-12",
    notes: [
      { id: 1, text: "Strong Laravel experience", timestamp: "2024-01-20T10:30:00Z" }
    ]
  },
  {
    id: 3,
    name: "john",
    role: "Frontend Developer",
    skills: ["React", "TypeScript", "CSS", "Redux"],
    experienceLevel: "Mid",
    status: "APPLIED",
    email: "john@gmail.com",
    phone: "+1 234-567-8903",
    appliedDate: "2024-01-18",
    notes: []
  },
  {
    id: 4,
    name: "David Kim",
    role: "DevOps Engineer",
    skills: ["Docker", "Kubernetes", "AWS", "CI/CD"],
    experienceLevel: "Mid",
    status: "REJECTED",
    email: "davidkim@gmail.com",
    phone: "+1 234-567-8904",
    appliedDate: "2024-01-10",
    notes: [
      { id: 1, text: "Not a good culture fit", timestamp: "2024-01-22T14:15:00Z" }
    ]
  },
  {
    id: 5,
    name: "Sawani",
    role: "Full Stack Developer",
    skills: ["React", "Node.js", "PostgreSQL", "REST APIs", "GraphQL"],
    experienceLevel: "Junior",
    status: "SHORTLISTED",
    email: "sawani@gmail.com",
    phone: "+1 234-567-8905",
    appliedDate: "2024-01-14",
    notes: []
  },
  {
    id: 6,
    name: "Alex Roy",
    role: "Backend Intern",
    skills: ["Node.js", "Express", "MongoDB", "REST APIs"],
    experienceLevel: "Intern",
    status: "APPLIED",
    email: "alexroy@gmail.com",
    phone: "+1 234-567-8906",
    appliedDate: "2024-01-19",
    notes: []
  },
  {
    id: 7,
    name: "Priya Patel",
    role: "Full Stack Developer",
    skills: ["React", "Laravel", "MySQL", "Docker", "Redis"],
    experienceLevel: "Mid",
    status: "SHORTLISTED",
    email: "priyapatel@gmail.com",
    phone: "+1 234-567-8907",
    appliedDate: "2024-01-11",
    notes: [
      { id: 1, text: "Excellent technical skills", timestamp: "2024-01-21T09:00:00Z" }
    ]
  },
  {
    id: 8,
    name: "James",
    role: "Frontend Intern",
    skills: ["React", "JavaScript", "CSS", "HTML"],
    experienceLevel: "Intern",
    status: "APPLIED",
    email: "james@gmail.com",
    phone: "+1 234-567-8908",
    appliedDate: "2024-01-16",
    notes: []
  },
  {
    id: 9,
    name: "Linkeswar",
    role: "Backend Developer",
    skills: ["Spring Boot", "Java", "PostgreSQL", "Microservices"],
    experienceLevel: "Junior",
    status: "REJECTED",
    email: "linkeswar@gmail.com",
    phone: "+1 234-567-8909",
    appliedDate: "2024-01-09",
    notes: [
      { id: 1, text: "Lacks required experience", timestamp: "2024-01-23T11:30:00Z" }
    ]
  },
  {
    id: 10,
    name: "Robert",
    role: "Full Stack Developer",
    skills: ["React", "Node.js", "SQL", "MongoDB", "Docker", "AWS"],
    experienceLevel: "Mid",
    status: "SHORTLISTED",
    email: "robert@gmail.com",
    phone: "+1 234-567-8910",
    appliedDate: "2024-01-13",
    notes: []
  }
];

module.exports = candidates;