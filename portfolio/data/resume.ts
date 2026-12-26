// All content below comes from Harsh's resume. Edit here to update the site.
export const profile = {
  name: "Harsh Khandelwal",
  role: "Software Engineer · Test Automation (SDET)",
  location: "Pune, India",
  email: "harshkhandelwal259@gmail.com",
  linkedin: "https://www.linkedin.com/in/harsh-khandelwal3",
  github: "https://github.com/harshk381",
  summary:
    "Certified QA Automation Engineer (SDET) with 2.8 years of experience designing and developing test automation frameworks using Java, Selenium WebDriver, TestNG and Cucumber (BDD) across enterprise banking and OTT platforms. Worked with API testing (Postman, REST Assured), Jenkins CI/CD pipeline integration, functional testing and cross-platform quality assurance within fast-paced Agile teams. Delivered measurable quality gains, including a 40% reduction in manual testing effort and a 90% drop in critical post-release defects. Actively extending this QA foundation into AI-assisted testing workflows using Python and GenAI tools.",
};

export const stats = [
  { value: "2.8", label: "Years of experience" },
  { value: "200+", label: "Automated test cases (banking platform)" },
  { value: "90%", label: "Fewer critical post-release defects" },
  { value: "40%", label: "Less manual testing effort" },
  { value: "7", label: "Countries launched (BritBox)" },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Automation Testing", items: ["Selenium WebDriver", "TestNG", "Cucumber BDD/Gherkin", "JUnit", "Selenium Grid", "Hybrid & Data-Driven Frameworks", "Playwright"] },
  { group: "API Testing", items: ["Postman", "REST Assured", "API Test Automation"] },
  { group: "Development & Scripting", items: ["Java", "Python", "Maven", "JDBC", "Node JS", "JavaScript", "TypeScript", "Data Structures & Algorithms"] },
  { group: "CI/CD & DevOps", items: ["Jenkins", "GitHub", "GitHub Actions", "Bitbucket", "Git", "Autosys", "Microsoft Azure", "Linux"] },
  { group: "Manual Testing", items: ["Functional", "Regression & Sanity", "Test Planning", "Test Case/Scenario Design", "Test Data Management"] },
  { group: "Test Management & Databases", items: ["SQL", "MySQL", "PostgreSQL", "Jira", "Zephyr", "Qase", "Agile/Scrum"] },
  { group: "AI / GenAI Tools", items: ["Prompt Engineering", "GitHub Copilot", "ChatGPT", "Gemini", "Claude Code"] },
];

export const experience = {
  company: "LTIMindtree",
  title: "QA Automation Engineer (SDET)",
  period: "Apr 2024 – Dec 2026",
  bullets: [
    "Developed 200+ automated test cases using Java, Selenium WebDriver, TestNG, Cucumber BDD, Maven and JDBC for a high-traffic banking platform, achieving a 40% reduction in manual testing cycles.",
    "Performed API testing using Postman, validating REST endpoints, request/response payloads, status codes and backend data consistency to identify integration issues during testing.",
    "Worked with Jenkins-based CI/CD pipelines integrated with Bitbucket for automated test execution, HTML Spark report generation and test result archiving.",
    "Executed functional, regression, sanity and end-to-end testing across banking and streaming applications, covering web and Smart TV platforms while managing defects through Jira and Zephyr/QASE.",
  ],
};

export const projects = [
  {
    title: "Citi Bank · Digital Banking Platform",
    meta: "QA Automation Engineer · Aug 2024 – Jan 2026",
    desc: "Designed and maintained Citi's internal FAST hybrid automation framework (Java, Selenium WebDriver, TestNG, Cucumber BDD) using Page Object Model and data-driven testing, with Jenkins CI/CD pipelines and structured HTML Spark reports per release.",
    highlights: ["200+ automated test cases", "−40% manual testing cycles"],
    tags: ["Selenium", "TestNG", "Jenkins", "Bitbucket"],
  },
  {
    title: "BritBox (BBC Studios) · Streaming Platform",
    meta: "QA Engineer · Feb 2026 – Nov 2026",
    desc: "End-to-end regression, functional and sanity cycles for a streaming app across 7 countries on web and Smart TV, backend API validation with Postman, and Playwright UI automation in TypeScript using Page Object Model.",
    highlights: ["Zero critical defects per regional launch", "Playwright + TypeScript (POM)"],
    tags: ["Playwright", "TypeScript", "Postman", "Charles Proxy", "Qase"],
  },
  {
    title: "Made-in-China · E-Commerce Training Project",
    meta: "LTIMindtree Training Program · Apr – Jul 2024",
    desc: "50+ automated UI test cases with structured HTML Spark reports; took part in test planning, execution, defect tracking and automation reporting in an Agile workflow.",
    highlights: ["50+ automated UI tests", "Test planning to reporting"],
    tags: ["Selenium", "Cucumber BDD", "TestNG"],
  },
];

export const certifications = [
  "Certified Professional Selenium Tester (CPST) – GAQM",
  "API Testing Masterclass: Postman & REST Assured – Udemy",
  "Playwright: Web Automation Testing – Udemy",
  "Java Spring Framework, Spring Boot & Spring AI (GenAI) – Udemy",
  "Microsoft Azure Fundamentals Badges",
  "4-Star Java Badge – HackerRank",
];

export const education = {
  degree: "Bachelor of Engineering, Computer Science and Engineering",
  school: "AISSMS College of Engineering, Pune",
  period: "Jun 2019 – Jun 2023",
  grade: "CGPA: 8.40",
};
