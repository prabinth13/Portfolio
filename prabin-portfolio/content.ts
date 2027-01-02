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
 ["UNICLI, Geneva","United Nations Institute for Capability and Learning Innovation","January 2027 – present",["Supporting the UNITAR and UN Staff College merger on the technology side"]],
 ["UNITAR, Geneva","IT Support and Asset Management","February 2025 – December 2026",["End-to-end IT support: hardware, software, networks, Microsoft 365, printers, audiovisual and ICT services","Moodle and Event Management System administration for training programmes","Support for organisational websites and digital platforms","Information security, data protection, software assessments and ICT policy alignment","IT asset lifecycle: deployment, inventory, verification, transfers, disposal, reporting","User guides, documentation, digital standards and training materials","Power Apps workflows, including IP Due Diligence and PSEA request processes"]],
 ["UNOSAT, Geneva","Communications Trainee","June – December 2024",["Turned complex geospatial information into multimedia content","Infographics, animations, videos and articles","Communication of satellite mapping and disaster response","Knowledge sharing and institutional visibility","Article: How Behavioural Science Insights Shape Our Learning Events","Article: Celebrating 20 Years of GDACS","Article: Strengthening Capacities in Geospatial Information for Improved Resilience in Bhutan"]],
 ["UN ESCAP, Bangkok","Graphic / User Interface Designer","January – May 2023",["Programme monitoring tools and dashboards","Improvements to the Programme Monitoring Tool","User-friendly interfaces and information visualisation","Interface graphics, icons, colour schemes and components"]],
 ["WHO, Nepal","Information Management Associate (Aug 2021 – Sep 2022), previously Assistant (Feb – Aug 2021)","2021 – 2022",["Public health information management and data-driven decisions","Digital maps and visualisations for emergency response","Surveillance systems and health databases","Redesign of the Ministry of Health Bagmati website","COVID-19 vaccination record digitisation; IT focal point for the Karnali pilot","Telemedicine centres at Karnali Academy of Health Sciences and Bheri Hospital","Training and information systems for health stakeholders"]]];

export const earlier = ["Angular Developer, Innovate Nepal Group (2019)","Web Content Writer, BMP Infology (2018)","Research Intern, Canopy Nepal (2017–2018)","Operations Intern, Accountability Lab (2014–2015)"];

const todo = "To be added: verified outcomes and supporting evidence.";
const p = (slug: string, title: string, org: string, role: string, challenge: string, contribution: string, methods: string, outcome = todo) => ({ slug, title, org, role, challenge, contribution, methods, outcome });
export const projects = [
 p("e-government-kathmandu","E-government and public service delivery in Kathmandu","Asian Institute of Technology","Master’s researcher",
 "Governments increasingly move services online, but a digital system only matters if people can reach it and feel the difference. This study looked at Kathmandu Metropolitan City through its Electronic Building Permit System (e-BPS).",
 "I examined how citizens experience the system, focusing on three things: access to the service, the efficiency of the process and the quality of what people receive. The work was later published in JeDEM with Vatcharaporn Esichaikul.",
 "The study combined a survey of 113 respondents with 14 qualitative interviews, so that broad patterns could be read alongside individual experience.",
 "The results indicate that e-government has significantly improved service delivery. Challenges remain in user participation and system accessibility, which matters for policymakers and urban planners designing the next generation of services."),
 p("public-health-information","Public health information and digital health","WHO","Information Management Assistant, then Associate",
 "Health decisions and emergency response depend on information that is timely and usable. Turning data from many places into something decision-makers can act on is as much an organisational task as a technical one.",
 "I developed digital maps and visualisations for emergency response, contributed to surveillance systems and health databases, and served as IT focal point for Karnali during the vaccination record digitisation pilot. I also helped establish telemedicine centres at Karnali Academy of Health Sciences and Bheri Hospital.",
 "The work drew on health information systems, digital mapping and data visualisation, together with training for health stakeholders who use these tools."),
 p("programme-monitoring","Digital programme monitoring tool","UN ESCAP","Graphic / User Interface Designer",
 "Monitoring information supports decisions only when people can find it, read it and trust what they see. A clear interface is what turns programme data into something teams can use.",
 "I supported improvements to the Programme Monitoring Tool, working on user-friendly interfaces and developing graphics, icons, colour schemes and visual components.",
 "The work combined user interface design, dashboard layout and information visualisation, with attention to consistency across the tool."),
 p("workflow-automation","Digital workflows and automation","UNITAR","IT Support and Asset Management",
 "Request processes that rely on scattered messages are hard to follow and hard to repeat. Consistent steps and clear documentation make them easier for everyone involved.",
 "I contributed to solutions supporting IP Due Diligence and PSEA request processes, and to the design and improvement of digital workflows.",
 "The work uses Microsoft Power Apps alongside process standardisation and user documentation."),
 p("it-support-assistant","IT Support Assistant, an AI prototype","Prototype","Prototype developer",
 "Support knowledge often exists but is difficult to find at the moment someone needs it. Better access to it can help users solve common issues and free support staff for harder ones.",
 "I built a prototype assistant that answers from an organisational knowledge base, exploring how AI could improve self-service and IT support operations.",
 "The prototype applies retrieval-augmented generation and prompt engineering, with responsible AI as a design concern.",
 "This is a prototype rather than a production deployment, and no performance results are claimed."),
 p("geospatial-communication","Geospatial communication and disaster response","UNOSAT","Communications Trainee",
 "Satellite analysis can be vital during disasters, yet it is often difficult to read for people outside the specialist community.",
 "I translated complex geospatial information into accessible material, producing infographics, animations, videos and articles about satellite mapping and disaster response.",
 "The work combined satellite mapping outputs with data storytelling and visual design for different audiences.")];

export const research = [
 { title: "The impact of e-government on public services: Access, efficiency, and quality in Kathmandu metropolitan city", authors: "P. Thapaliya, V. Esichaikul", publisher: "JeDEM, 17(1), 65–79", date: "February 2025", link: "https://jedem.org/index.php/jedem/article/view/972",
   abstract: "How Kathmandu’s electronic building permit system affects access, efficiency and quality. Services improved significantly, while participation and accessibility remain challenges." },
 { title: "Social Media Disorder and Its Association with Depression and Self-Esteem Among the Adolescents of Kathmandu Metropolitan City: A Cross-Sectional Analytical Study", authors: "S. Sthapit, M. B. Kunwar, A. Acharya, S. Parajuli, P. Thapaliya", publisher: "Acquaint Publications", date: "October 2022", link: "https://www.acquaintpublications.com/article/social_media_disorder_and_its_association_with_depression_and_self_esteem_among_the_adolescents_of_kathmandu_metropolitan_city_a_cross_sectional_analytical_study",
   abstract: "A study of 418 adolescents, which found 35.4% met the criteria for social media disorder, with a moderate positive correlation with depression." },
 { title: "Bridging the Gap Between Public and Private Schools – Report", authors: "", publisher: "Report", date: "", link: "", abstract: "" }];

export const education = [["2022 – 2024","Master’s in Information and Communications Technologies","Asian Institute of Technology, Thailand. Royal Thai Government King’s Scholarship."],["2016 – 2020","Bachelor’s in Computing / IT, First Class Honours","London Metropolitan University / Islington College"],["2011 – 2016","High School Diploma, Management","Trinity International College, Nepal"]];

export const skills = {
 "Digital transformation":"E-governance, digital government, ICT4D, digital governance, service delivery, process automation",
 "Information management":"Information systems, data management, data visualisation, GIS and mapping, knowledge management, information security",
 "IT administration":"IT support, asset management, Microsoft 365, Entra ID, Moodle, SharePoint, Power Platform",
 "AI and emerging technology":"Generative AI, prompt engineering, RAG, responsible AI, AI ethics, AI for international organisations",
 "Development and design":"UI/UX design, Figma, digital communication, technical documentation, web technologies",
 "Certifications":"IBM AI Analyst 2021 Mastery Award, Cybersecurity Essentials and Preventing Phishing, BSAFE, PSEA, UN To Serve With Pride",
 "Languages":"Nepali (native), English (full professional), Hindi (professional working), French (elementary)" };
