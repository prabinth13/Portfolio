// All editable text lives here. To add a photo or CV: public/portrait.jpg, public/cv.pdf
export const me = { name: "Prabin Thapaliya", headline: "E-Governance & Digital Transformation | IT Administration & Operations",
 email: "prabinth13@gmail.com", linkedin: "https://www.linkedin.com/in/prabinth13", place: "Geneva, Switzerland",
 intro: "I work at the intersection of technology, information management, and international development, helping organisations improve digital systems, operational processes, and public service delivery.",
 more: "From supporting digital operations at the United Nations to contributing to public health information systems, e-governance research, and digital innovation, my work focuses on using technology to solve practical problems." };

export const about = [
 "My question is simple: how can technology and digital institutions help governments and international organisations deliver better services?",
 "I have approached it from several sides: public health information in Nepal, interface design in Bangkok, satellite mapping communication and IT operations in Geneva.",
 "I hold a First Class Honours degree in Computing/IT from Islington College (London Metropolitan University) and a Master’s in ICT from the Asian Institute of Technology, supported by the Royal Thai Government King’s Scholarship."];

export const jobs: [string, string, string, string[]][] = [
 ["UNITAR, Geneva","IT Support and Asset Management","February 2025 – present",["End-to-end IT support: hardware, software, networks, Microsoft 365, printers, audiovisual and ICT services","Moodle and Event Management System administration for training programmes","Support for organisational websites and digital platforms","Information security, data protection, software assessments and ICT policy alignment","IT asset lifecycle: deployment, inventory, verification, transfers, disposal, reporting","User guides, documentation, digital standards and training materials","Power Apps workflows, including IP Due Diligence and PSEA request processes"]],
 ["UNOSAT, Geneva","Communications Trainee","June – December 2024",["Turned complex geospatial information into multimedia content","Infographics, animations, videos and articles","Communication of satellite mapping and disaster response","Knowledge sharing and institutional visibility","Article: How Behavioural Science Insights Shape Our Learning Events","Article: Celebrating 20 Years of GDACS","Article: Strengthening Capacities in Geospatial Information for Improved Resilience in Bhutan"]],
 ["UN ESCAP, Bangkok","Graphic / User Interface Designer","January – May 2023",["Programme monitoring tools and dashboards","Improvements to the Programme Monitoring Tool","User-friendly interfaces and information visualisation","Interface graphics, icons, colour schemes and components"]],
 ["WHO, Nepal","Information Management Associate (Aug 2021 – Sep 2022), previously Assistant (Feb – Aug 2021)","2021 – 2022",["Public health information management and data-driven decisions","Digital maps and visualisations for emergency response","Surveillance systems and health databases","Redesign of the Ministry of Health Bagmati website","COVID-19 vaccination record digitisation; IT focal point for the Karnali pilot","Telemedicine centres at Karnali Academy of Health Sciences and Bheri Hospital","Training and information systems for health stakeholders"]]];

export const earlier = ["Angular Developer, Innovate Nepal Group (2019)","Web Content Writer, BMP Infology (2018)","Research Intern, Canopy Nepal (2017–2018)","Operations Intern, Accountability Lab (2014–2015)"];

const todo = "To be added: verified outcomes and supporting evidence.";
const p = (slug: string, title: string, org: string, role: string, challenge: string, contribution: string, methods: string, outcome = todo) => ({ slug, title, org, role, challenge, contribution, methods, outcome });
export const projects = [
 p("e-government-kathmandu","E-government and public service delivery in Kathmandu","Asian Institute of Technology","Master’s researcher","How does e-government affect public services? The study examined Kathmandu Metropolitan City’s Electronic Building Permit System (E-BPS).","Researched accessibility, efficiency and service quality.","113 survey respondents and 14 qualitative interviews.","To be added: key findings and implications for digital government, taken from the thesis."),
 p("public-health-information","Public health information and digital health","WHO","Information Management Assistant, then Associate","Health decisions and emergency response need timely, usable information.","Supported mapping, surveillance databases, vaccination record digitisation and telemedicine centres.","Health information systems, digital mapping, data visualisation."),
 p("programme-monitoring","Digital programme monitoring tool","UN ESCAP","Graphic / UI Designer","Monitoring information supports decisions only when people can read and use it.","Supported improvements to the Programme Monitoring Tool with interfaces, icons and colour schemes.","User interface design, dashboards, information visualisation."),
 p("workflow-automation","Digital workflows and automation","UNITAR","IT Support and Asset Management","Request processes benefit from consistent steps and clear documentation.","Contributed to solutions for IP Due Diligence and PSEA request processes.","Microsoft Power Apps, process standardisation, documentation."),
 p("it-support-assistant","IT Support Assistant, an AI prototype","Prototype","Prototype developer","Support knowledge is often hard to find when a user needs it.","Built a prototype assistant on an organisational knowledge base, aimed at self-service and IT support.","Retrieval-augmented generation, prompt engineering, responsible AI.","A prototype, not a production deployment. No performance results are claimed."),
 p("geospatial-communication","Geospatial communication and disaster response","UNOSAT","Communications Trainee","Satellite analysis must be understandable to audiences beyond specialists.","Created infographics, animations, videos and articles.","Satellite mapping, data storytelling, infographics.")];

// Fill abstract, status, publisher, date, link when verified.
export const research = ["The Impact of E-Government on Public Services: Access, Efficiency, and Quality in Kathmandu Metropolitan City","Bridging the Gap Between Public and Private Schools – Report","Social Media Disorder and Its Association with Depression and Self-Esteem Among the Adolescents of Kathmandu Metropolitan City: A Cross-Sectional Analytical Study"].map(title => ({ title, abstract: "", status: "", publisher: "", date: "", link: "" }));

export const education = [["2022 – 2024","Master’s in Information and Communications Technologies","Asian Institute of Technology, Thailand. Royal Thai Government King’s Scholarship."],["2016 – 2020","Bachelor’s in Computing / IT, First Class Honours","London Metropolitan University / Islington College"],["2011 – 2016","High School Diploma, Management","Trinity International College, Nepal"]];

export const skills = {
 "Digital transformation":"E-governance, digital government, ICT4D, digital governance, service delivery, process automation",
 "Information management":"Information systems, data management, data visualisation, GIS and mapping, knowledge management, information security",
 "IT administration":"IT support, asset management, Microsoft 365, Entra ID, Moodle, SharePoint, Power Platform",
 "AI and emerging technology":"Generative AI, prompt engineering, RAG, responsible AI, AI ethics, AI for international organisations",
 "Development and design":"UI/UX design, Figma, digital communication, technical documentation, web technologies",
 "Certifications":"IBM AI Analyst 2021 Mastery Award, Cybersecurity Essentials and Preventing Phishing, BSAFE, PSEA, UN To Serve With Pride",
 "Languages":"Nepali (native), English (full professional), Hindi (professional working), French (elementary)" };
