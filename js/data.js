/**
 * Resume & portfolio data for Abishek S.
 * Every factual detail matches the provided resume.
 */
window.DEFAULT_PORTFOLIO_DATA = {
  meta: {
    version: "1.1.0",
    lastUpdated: "2026-12-21",
    declaration: "I hereby declare that the above information is true and correct to the best of my knowledge and belief.",
    declarationPlace: "Coimbatore",
    declarationName: "S. ABISHEK"
  },
  profile: {
    fullName: "Abishek S",
    displayFirst: "Abishek",
    displayLast: "S",
    monogram: "AS",
    signatureName: "S. ABISHEK",
    tagline: "MCA student · Java, Python & Android",
    shortIntro:
      "I'm an MCA student at Bharathiar University in Coimbatore. I enjoy building practical Android and web applications with Java, Python, MySQL, and SQLite, and I'm looking for a software development or IT role where I can learn and contribute.",
    location: "Coimbatore, India",
    timezone: "Asia/Kolkata",
    availability: "Looking for software development or IT roles",
    availabilityActive: true,
    email: "abikalai.ks@gmail.com",
    phone: "+91 9159217050",
    linkedin: "https://www.linkedin.com/in/abisheksurya",
    linkedinLabel: "linkedin.com/in/abisheksurya",
<<<<<<< HEAD
    github: "https://github.com/abishek1234-surya?tab=repositories",
    githubLabel: "github.com/abishek1234-surya",
=======
>>>>>>> 45b66d36e608eb739fb24baa0783d0e3b5a73b45
    careerObjective:
      "A motivated MCA student with a good understanding of Python, Java, Web Development, Android Programming, MySQL and SQLite. Looking for a job opportunity in software development or IT domain to utilize the technical knowledge and problem-solving abilities gained from the projects carried out and continually acquire new technologies."
  },
  education: [
    {
      id: "edu-mca",
      degree: "Master of Computer Applications (MCA)",
      shortDegree: "MCA",
      period: "2025 – Present",
      institution: "Bharathiar University",
      location: "Coimbatore, India",
      status: "Currently Pursuing",
      scoreLabel: "Currently Pursuing",
      scoreValue: null,
      note: "Building deeper foundations in software development, databases, and application design."
    },
    {
      id: "edu-bca",
      degree: "Bachelor of Computer Applications (BCA)",
      shortDegree: "BCA",
      period: "2022 – 2025",
      institution: "Sri Ramakrishna College of Arts and Science",
      location: "Coimbatore, India",
      status: "Graduated",
      scoreLabel: "74% GPA",
      scoreValue: 74,
      note: "Final year project: Laboratory Management System (HTML, CSS, Bootstrap, Java JSP/Servlets, MySQL, GlassFish)."
    },
    {
      id: "edu-hsc",
      degree: "HSC – Computer Science",
      shortDegree: "HSC",
      period: "2020",
      institution: "SRMV Swamy Sivananda Matric Hr. Sec. School",
      location: "Coimbatore, India",
      status: "Completed",
      scoreLabel: "80%",
      scoreValue: 80,
      note: "Higher secondary studies focused on Computer Science."
    }
  ],
  certifications: [
    {
      id: "cert-python",
      title: "Python",
      issuer: "Spoken Tutorial (IIT Bombay)",
      category: "Language",
      summary: "Core Python fundamentals, control flow, functions, and everyday scripting.",
      skillIds: ["python"]
    },
    {
      id: "cert-html-css",
      title: "HTML and CSS",
      issuer: "Spoken Tutorial (IIT Bombay)",
      category: "Web",
      summary: "Markup structure, page layouts, and styling for the web.",
      skillIds: ["html", "css"]
    },
    {
      id: "cert-java",
      title: "Java",
      issuer: "Spoken Tutorial (IIT Bombay)",
      category: "Language",
      summary: "Object-oriented programming fundamentals in Java.",
      skillIds: ["java"]
    }
  ],
  skillCategories: [
    { id: "Languages", label: "Programming Languages" },
    { id: "Web", label: "Web Technologies" },
    { id: "Databases", label: "Database Systems" },
    { id: "Applied", label: "Also Used in Projects" }
  ],
  skills: [
    {
      id: "python",
      name: "Python",
      category: "Languages",
      source: "Core",
      description: "Listed core language, also certified via Spoken Tutorial (IIT Bombay)."
    },
    {
      id: "java",
      name: "Java",
      category: "Languages",
      source: "Core",
      description: "Object-oriented programming, IIT Bombay certified, and used with JSP/Servlets in my final year project."
    },
    {
      id: "html",
      name: "HTML",
      category: "Web",
      source: "Core",
      description: "Clean page structure, certified via Spoken Tutorial (IIT Bombay) and used in web project UI."
    },
    {
      id: "css",
      name: "CSS",
      category: "Web",
      source: "Core",
      description: "Styling and layouts, certified via Spoken Tutorial (IIT Bombay) and used in web project UI."
    },
    {
      id: "mysql",
      name: "MySQL",
      category: "Databases",
      source: "Core",
      description: "Relational database backing appointments and verification records in the Laboratory Management System."
    },
    {
      id: "sqlite",
      name: "SQLite",
      category: "Databases",
      source: "Core",
      description: "On-device database storing screen-time and app usage history inside Mobile Application Tracker."
    },
    {
      id: "android",
      name: "Android Programming",
      category: "Applied",
      source: "Project",
      description: "Used to build the Mobile Application Tracker app for daily screen-time monitoring."
    },
    {
      id: "firebase",
      name: "Firebase Firestore",
      category: "Applied",
      source: "Project",
      description: "Paired with SQLite for cloud sync in Mobile Application Tracker."
    },
    {
      id: "bootstrap",
      name: "Bootstrap",
      category: "Applied",
      source: "Project",
      description: "Responsive UI styling in the Laboratory Management System."
    },
    {
      id: "jsp-servlets",
      name: "JSP / Servlets",
      category: "Applied",
      source: "Project",
      description: "Server-side Java handling test booking and technician approval flows."
    },
    {
      id: "glassfish",
      name: "GlassFish Server",
      category: "Applied",
      source: "Project",
      description: "Application server used to host and run the Laboratory Management System."
    }
  ],
  projects: [
    {
      id: "proj-mobile-tracker",
      title: "Mobile Application Tracker",
      subtitle: "Android Mobile Addiction Tracker",
      kind: "Personal Project",
      domain: "Android",
      featured: true,
      demoType: "tracker",
      summary:
        "An Android-based Mobile Addiction Tracker to monitor daily screen time and individual app usage, with screen-time limits, app blocking, a Pomodoro focus timer, gamification, and usage reports.",
      problem:
        "It's easy to lose track of hours spent bouncing between apps. I wanted a single Android app that shows where time goes and actually helps cut down distractions.",
      solution:
        "Built an Android tracker combining usage analytics, per-app daily limits, blocking, a Pomodoro focus timer, and light gamification. SQLite keeps records fast on the phone while Firebase Firestore handles cloud sync.",
      highlights: [
        "Monitors daily screen time and individual app usage",
        "Customizable screen-time limits and app blocking",
        "Built-in Pomodoro focus timer for distraction-free study or work blocks",
        "Gamification and usage reports to track consistency over time",
        "SQLite for local data management and Firebase Firestore for cloud sync"
      ],
      architecture: [
        { label: "Android App UI", detail: "Dashboard, daily limits, Pomodoro timer, and usage reports" },
        { label: "Tracking & Blocking", detail: "Monitors usage per app and applies limits" },
        { label: "SQLite", detail: "Stores usage history locally on the device" },
        { label: "Firebase Firestore", detail: "Syncs user records to the cloud" }
      ],
      techStack: ["Android", "SQLite", "Firebase Firestore"],
      skillIds: ["android", "sqlite", "firebase"]
    },
    {
      id: "proj-lab-management",
      title: "Laboratory Management System",
      subtitle: "Appointment & Technician Approval Web App",
      kind: "UG Final Year Project",
      domain: "Web App",
      featured: true,
      demoType: "lab",
      summary:
        "A web application for laboratory appointment management where users schedule tests online and technicians authenticate requests with notifications. Built with HTML, CSS, Bootstrap, Java (JSP/Servlets), and MySQL on GlassFish.",
      problem:
        "Coordinating lab test slots manually makes it harder to keep track of requests and tell users when their appointment is actually confirmed.",
      solution:
        "Created a Java web app on GlassFish where users pick a test and book a slot, and lab technicians verify incoming requests and send status notifications backed by MySQL.",
      highlights: [
        "Users can browse and schedule laboratory tests online",
        "Technicians review and authenticate incoming appointment requests",
        "Status notifications keep users updated on their bookings",
        "Responsive pages styled with HTML, CSS, and Bootstrap",
        "Java (JSP/Servlets) backend with MySQL running on GlassFish server"
      ],
      architecture: [
        { label: "Web Interface", detail: "HTML, CSS, and Bootstrap forms and request lists" },
        { label: "JSP & Servlets", detail: "Handles booking routes and technician authentication" },
        { label: "GlassFish Server", detail: "Hosts and runs the Java web application" },
        { label: "MySQL", detail: "Stores appointments, users, and approval statuses" }
      ],
      techStack: ["HTML", "CSS", "Bootstrap", "Java (JSP/Servlets)", "MySQL", "GlassFish"],
      skillIds: ["html", "css", "bootstrap", "java", "jsp-servlets", "mysql", "glassfish"]
    }
  ]
};

