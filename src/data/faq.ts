export interface FAQItem {
  question: string;
  answer: string;
  keywords: string[];
}

export const faqData: FAQItem[] = [
  //Quick Questions about the company, services, products, case studies, blogs, and contact information to help users get immediate answers without needing to navigate the website.
  {
    question:"Tell me about Virtuebyte",
    answer:"VirtueByte provides end-to-end technology consulting services including Salesforce implementation and CRM optimization, AI and machine learning solutions, cloud migration,DevOps automation, data analytics, and offshore development teams. Our goal is to help businesses build scalable, efficient, and future-ready technology ecosystems.",
    keywords: ["company", "about", "virtuebyte", "overview", "mission"]
  },

 {
   question:"What AI/ML services do you offer?",
   answer:"We help automate repetitive and time-consuming business processes by implementing machine learning models, intelligent workflows, and AI-powered systems. This includes automating tasks such as customer support through chatbots, data processing, predictive analysis, and decision-making workflows. With structured AI implementation, businesses can reduce manual effort, improve accuracy, and increase operational efficiency while scaling faster with minimal human intervention.",
   keywords: ["AI", "ML", "machine learning", "artificial intelligence", "predictive analytics", "NLP", "computer vision"]
  },
 {
  question:"How can you help with Salesforce?",
  answer:"We help with CRM setup, customization, automation workflows, integrations, data migration, reporting configuration, and ongoing support, including Salesforce CRM support services.",
  keywords: ["salesforce", "CRM", "implementation", "consulting", "custom development", "data migration"]
 },
 {
  question:"What cloud services do you provide?",
  answer:"We support AWS, Microsoft Azure, and multi-cloud environments, along with container-based deployments using Kubernetes. We implement encryption, access controls,compliance frameworks, continuous monitoring, and governance policies to ensure secure cloud operations.",
  keywords: ["cloud", "migration", "AWS", "Azure", "hybrid", "infrastructure", "security"]
 },
 {
  question:"Do you offer offshore development teams?",
  answer:"Yes. We support DevOps consulting, CI/CD implementation, cloud migration, and infrastructure automation. Offshore teams often include DevOps engineers, cloud architects, and automation experts to ensure seamless delivery and scalability.",
  keywords: ["offshore", "development teams", "dedicated", "remote", "outsourcing", "cost efficiency"]
 },
 {
  question:"How can you help with data analytics?",
  answer: "We start with understanding your business needs and data sources. Our process includes data assessment, analytics framework design, dashboard creation, predictive modeling, and training your team. Contact us for a consultation to discuss your specific requirements.",
  keywords: ["data analytics", "business intelligence", "dashboards", "predictive modeling", "data assessment"]
 },
 {
  question:"What products and solutions do you offer?",
  answer:"We work with structured, semi-structured, and unstructured data, including customer data, transaction data, operational data, IoT data, and third-party datasets. Our team ensures proper data cleaning, transformation, and modelling to extract meaningful insights regardless of data complexity.",
  keywords: ["products", "virtuelite", "virtunest", "software", "solutions"]
 },
 {
  question:"Can I see your case studies?",
  answer: "Yes, we have detailed case studies showcasing our successful projects. Visit our case studies page at virtuebytech.com/case-studies to explore how we've helped clients in manufacturing, healthcare, and finance achieve their goals through our technology solutions.",
  keywords: ["case studies", "examples", "projects", "success stories"]
 },
 {
  question:"Do you have blogs or insights?",
  answer: "Our blog features insights on the latest trends in AI, Salesforce, cloud computing, and DevOps. Check out our blog at virtuebytech.com/blog for articles, tutorials, and industry updates. We regularly publish content to help businesses stay ahead in technology.",
  keywords: ["blog", "articles", "insights", "trends", "tutorials"]
 },
 {
  question:"How can I contact your team?",
  answer: "For sales-related inquiries, please contact us at sales@virtuebytech.com  or call +91-20-677088756, and for job opportunities or career-related queries, reach out to us at careers@virtuebytech.com",
  keywords: ["contact", "email", "phone", "support", "reach out"]
 },

// "What AI/ML services do you offer?" related questions:

{
  question: "How much does AI/ML consulting typically cost?",
  answer:"The cost varies depending on project complexity, data maturity, infrastructure requirements, and deployment scope. We provide a structured assessment to define budget expectations before implementation begins.",
  keywords: ["cost", "pricing", "ai consulting", "ml consulting", "quote"]
},
{
    question: "What AI/ML technologies and platforms do you work with?",
    answer:"We work with modern AI frameworks including Python-based ML libraries, cloud AI services, API integrations, and scalable enterprise infrastructure platforms.",
    keywords: ["AI technologies", "ML platforms", "TensorFlow", "PyTorch", "scikit-learn", "AWS SageMaker", "Azure Machine Learning", "Google Cloud AI"]
},
{
  question: "How long does it take to implement an AI solution?",
  answer:"Clients typically experience improved operational efficiency, better forecasting accuracy, reduced manual workload, enhanced customer experience, and measurable ROI.",
  keywords: ["timeline", "duration", "implementation time", "AI project"]
},
{
  question: "Can AI/ML solutions integrate with our existing systems?",
  answer:"Yes, modern AI solutions are designed to integrate seamlessly with existing systems such as CRM platforms, ERP software, cloud infrastructure, and data warehouses. Through APIs and cloud-based architectures, AI can enhance your current workflows without disrupting operations.",
  keywords: ["integration", "existing systems", "APIs", "connectors", "compatibility"]
},

//------------------------------------------------------------------------------------------


//  "How can you help with Salesforce ?": related questions:
{
  question: "What is included in your Salesforce implementation services?",
  answer:"Our Salesforce implementation services include CRM setup, customization, automation workflows, integrations, data migration, reporting configuration, and ongoing support, including Salesforce CRM support services.",
  keywords: ["salesforce implementation", "CRM configuration", "custom development", "data migration", "integration", "user training", "support"]
},
{
question:"Can Salesforce be customized for our business workflows?",
answer:"Yes. We provide Salesforce custom solutions and advanced Salesforce customization solutions that tailor objects, workflows, dashboards, and automation to match your specific processes.",
keywords: ["salesforce customization", "custom objects", "automation", "integrations", "business workflows"]
},
{
  question:  "Do you support AppExchange integrations and custom development?",
  answer:"Yes. We implement AppExchange apps, build custom Lightning components, and provide Salesforce integration services for seamless connectivity.",
  keywords: ["AppExchange", "Salesforce integrations", "custom development", "Salesforce platform"]
},
{
  question: "Do you provide post-implementation Salesforce support?",
  answer:"Yes, we offer continuous Salesforce CRM support services to ensure your system evolves with your business. This includes performance optimization, feature enhancements, user support, and regular system updates to keep your CRM efficient and scalable.",
  keywords: ["salesforce support", "post-implementation", "monitoring", "updates", "training"]
},
{
  question: "How do you drive user adoption during Salesforce implementation?",
  answer:"We focus heavily on user adoption by providing customized training, intuitive UI configurations, and workflow alignment based on your team's daily operations. Our goal is to make Salesforce easy to use so your team can quickly adapt and maximize productivity.",
  keywords: ["user adoption", "salesforce implementation", "training", "change management", "support"]
},

//"What are your cloud migration services?": related questions:
{
    question:    "What does your cloud consulting service include?",
   answer:"It includes end-to-end support including cloud strategy, migration, cost optimization, DevOps automation, and ongoing infrastructure management. The goal is to improve scalability, reduce costs, and ensure secure cloud operations aligned with business growth.",
    keywords: ["cloud consulting", "infrastructure assessment", "migration planning", "data transfer", "security implementation", "performance optimization", "cost management"]
},
{
  question:"How much does cloud migration typically cost?",
 answer:"Cloud migration costs depend on infrastructure size, application complexity, and compliance requirements. We provide customized assessments to estimate accurate project budgets.",
  keywords: ["cloud migration cost", "pricing", "quote", "cloud consulting"]
},
{
  question: "How long does a cloud migration project take?",
  answer:"Timelines vary based on scope. Small migrations may take a few weeks, while enterprise cloud transformation projects can take several months.",
  keywords: ["cloud migration timeline", "duration", "project length", "cloud consulting"]
},
{
  question:  "Which cloud platforms do you support?",
 answer:"We support AWS, Microsoft Azure, and multi-cloud environments, along with container-based deployments using Kubernetes.",
  keywords: ["cloud platforms", "AWS", "Azure", "Google Cloud", "hybrid cloud"]
},
{
  question:  "How do you ensure security and compliance during migration?",
 answer:"We implement encryption, access controls, compliance frameworks, continuous monitoring,and governance policies to ensure secure cloud operations.",
  keywords: ["cloud security", "compliance", "encryption", "access controls", "GDPR", "HIPAA"]
},

// "Do you provide offshore development teams?":related questions:
{
  question:"What is an Offshore Development Center (ODC)?",
 answer:"An Offshore Development Center (ODC) is a dedicated team of developers in another country working exclusively on your projects, providing cost efficiency, global talent access, flexibility, and high quality with effective communication.",
  keywords: ["offshore development center", "ODC", "dedicated team", "remote development", "cost efficiency"]

},
{
  question:"How much does it cost to set up a dedicated offshore team?",
  answer:"The cost of setting up a dedicated offshore team depends on team size, required skills, and engagement duration. We offer flexible pricing models like hourly rates, fixed-price projects, and retainers, and provide customized quotes based on your needs.",
  keywords: ["offshore team cost", "pricing", "quote", "dedicated team"]
},
{
  question:"How do you ensure data security and IP protection?",
 answer:"We implement strict security protocols such as secure communication channels, access controls, regular audits, and compliance with international data protection regulations, along with NDAs and IP protection clauses to safeguard your intellectual property.",
  keywords: ["data security", "IP protection", "NDAs", "access controls", "compliance"]
},
{
  question:"What engagement models do you offer for offshore teams?",
answer:"We offer engagement models such as dedicated teams, project-based engagements, and staff augmentation, and we help you choose the best one based on your project requirements and business goals.",
  keywords: ["engagement models", "dedicated teams", "project-based", "staff augmentation"]
},
{
  question: "How quickly can you deploy a dedicated development team?",
  answer:"The deployment timeline for a dedicated development team depends on the team size and required skill sets, but typically we can deploy a team within 4–6 weeks after finalizing requirements and agreements.",
  keywords: ["deployment timeline", "dedicated team", "offshore development"]
},

//"How do I get started with data analytics?":  related questions:

{
  question: "What does data analytics consulting typically cost?",
  answer:"Costs vary depending on scope, data complexity, and infrastructure requirements. We provide customized proposals after assessing your business needs and objectives.",
  keywords: ["data analytics consulting cost", "pricing", "quote", "data consulting"]
},
{
  question:"Which analytics tools and technologies do you use?",
 answer:"We work with modern analytics stacks including Python, R, SQL, Power BI, Tableau, AWS analytics tools, Azure analytics services, and enterprise data warehouse platforms.",
   keywords: ["analytics tools", "Tableau", "Power BI", "Looker", "Python", "R", "AWS QuickSight", "Azure Synapse Analytics"]
},
{
  question: "How long does a data analytics implementation take?",
  answer:"Timelines depend on project scope. Small analytics deployments may take 4–8 weeks, while enterprise-scale transformations may require phased implementation over several months.",
  keywords: ["data analytics timeline", "duration", "project length", "data consulting"]
},
{
  question:"What business insights can data analytics provide?",
 answer:"Clients typically experience improved forecasting accuracy, operational efficiency, cost reduction, revenue optimization, and enhanced customer intelligence.",
  keywords: ["business insights", "customer behavior", "operational efficiency", "market trends", "predictive forecasts"]
},
{
  question:"How do you ensure data quality and security?",
  answer:"We implement strong data governance frameworks, validation testing, encryption protocols, and compliance standards to maintain data integrity and security.",
  keywords: ["data quality", "data security", "data cleansing", "validation", "encryption", "access controls", "compliance"]
},

// "Tell me about Virtuebyte": related questions:

{
  question: "What services does Virtuebyte offer?",
  answer:"VirtueByte provides end-to-end technology consulting services including Salesforce implementation and CRM optimization, AI and machine learning solutions, cloud migration, DevOps automation, data analytics, and offshore development teams. Our goal is to help businesses build scalable, efficient, and future-ready technology ecosystems.",
  keywords: ["services", "consulting", "salesforce", "ai", "cloud", "devops", "data analytics"]
},
{
  question: "Which industries does Virtuebyte work with?",
  answer: "We serve clients across various industries including manufacturing, healthcare, finance, retail, and technology. Our solutions are tailored to address industry-specific challenges and regulatory requirements.",
  keywords: ["industries", "manufacturing", "healthcare", "finance", "retail", "technology"]
},
{
  question: "Where is Virtuebyte located?",
  answer:"It is located at Wanowarie, Pune, 411040, Maharashtra, India",
  keywords: ["location", "headquarters", "offices", "global"]
},
{
  question:"How long has Virtuebyte been in business?",
answer: "Virtuebyte has been serving clients since 2020, building a reputation for delivering innovative technology solutions and exceptional service. Our experienced team has successfully completed hundreds of projects across various industries.",
keywords: ["experience", "years", "established", "history"]
},

//  "How can I contact you?": related questions:

{
  question:"What are your business hours?",
answer: "Our office hours are Monday to Friday, 9 AM to 6 PM EST. We also provide extended support through email ",
keywords: ["hours", "support", "availability", "contact"]
},
{
  question:  "Do you offer live chat or support assistance?",
  answer: "Yes, we offer live chat support on our website for immediate assistance. Our chatbot is available 24/7, and our team responds to live chat inquiries during business hours.",
  keywords: ["live chat", "support", "chatbot", "immediate"]
},
{
 question:"Can I schedule a consultation with your team?",
  answer: "Absolutely! You can schedule a free consultation through our website or by contacting us directly. We'll discuss your needs and provide tailored recommendations for your business.",
 keywords: ["consultation", "meeting", "schedule", "free"]
},
{
  question:   "How quickly do you respond to inquiries?",
  answer: "We aim to respond to all inquiries within 24 hours during business days. For urgent matters, we provide expedited support to ensure your needs are addressed promptly.",
  keywords: ["response time", "support", "availability", "contact"]

},

// "What products do you offer?": related questions:
{
  question: "Can you tell me more about VirtuElite?",
  answer: "VirtueLite is our AI-powered analytics platform that helps businesses gain insights from their data. It features predictive analytics, automated reporting, and user-friendly dashboards to make data-driven decisions easier.",
  keywords: ["virtuelite", "analytics", "ai", "platform"]
},
{
  question:"What is VirtuNest?",
  answer: "VirtueNest is our comprehensive cloud management suite that simplifies cloud operations across multiple providers. It includes monitoring, cost optimization, security management, and automated scaling features.",
  keywords: ["virtunest", "cloud", "management", "suite"]
},
{
  question:"Do you build custom software products?",
  answer: "Yes, we specialize in custom software development tailored to your specific business needs. From web applications to mobile apps and enterprise systems, we build scalable, secure solutions.",
  keywords: ["custom software", "development", "applications", "solutions"]
},
{
  question:"Are your solutions cloud-based?",
  answer: "Yes, all our products are cloud-native and designed for scalability and security. They can be deployed on AWS, Azure, or other cloud platforms, with options for hybrid deployments.",
  keywords: ["cloud-based", "products", "scalable", "secure"]
},

//   "Can you show me case studies?": related questions:
{
    question: "Do you have case studies in manufacturing?",
    answer: "Yes, we have case studies from manufacturing clients where we implemented AI for predictive maintenance, optimized supply chains, and improved operational efficiency. Contact us for detailed examples.",
    keywords: ["manufacturing", "case studies", "ai", "predictive maintenance"]
},
{
  question: "Do you have examples in healthcare?",
  answer: "In healthcare, we've helped clients with data analytics for patient outcomes, AI-powered diagnostics, secure cloud migrations, and compliance with HIPAA regulations. View our healthcare case studies on our website.",
  keywords: ["healthcare", "examples", "data analytics", "compliance"]
},
{
  question: "Can you share finance or fintech project experience?",
  answer: "Our finance projects include fraud detection systems, automated reporting, secure cloud infrastructure, and regulatory compliance solutions. We have extensive experience working with financial institutions to address their unique challenges.",
  keywords: ["finance", "fintech", "case studies", "fraud detection", "reporting", "compliance"]
},
{
  question:"Do you have success stories in the technology sector?",
answer: "Yes, we have case studies from technology clients where we developed custom software solutions, implemented AI/ML models, and optimized cloud infrastructure to drive innovation and growth. Contact us for detailed examples.",
keywords: ["technology", "case studies", "custom software", "AI/ML", "cloud optimization"]
},

//  "What blogs do you have?": related questions:
{
  question: "Do you have blogs on the latest AI trends?",
  answer: "Yes, we regularly publish articles on the latest AI trends, including developments in machine learning, natural language processing, and ethical AI. Check out our blog for the most recent insights.",
  keywords: ["AI trends", "machine learning", "NLP", "ethics"]
},
{
  question:"Do you publish Salesforce tips and updates?",
  answer: "Our blog features tips, best practices, and updates on Salesforce. We cover topics like new features, optimization strategies, and integration techniques to help you get the most out of your Salesforce investment.",
  keywords: ["Salesforce tips", "Salesforce updates", "best practices", "optimization"]
},
{
  question:  "Do you share cloud computing insights?",
  answer: "Yes, we provide insights on cloud computing trends, best practices for migration, cost optimization strategies, and security considerations. Our blog is a great resource for staying informed about the evolving cloud landscape.",
  keywords: ["cloud computing", "trends", "migration", "cost optimization", "security"]
},
{
  question:  "Do you have content on DevOps best practices?",
  answer: "Our blog includes articles on DevOps best practices, including CI/CD pipelines, infrastructure automation, containerization, and monitoring. We share insights to help you implement effective DevOps strategies.",
  keywords: ["DevOps", "best practices", "CI/CD", "automation", "monitoring"]
}
];
