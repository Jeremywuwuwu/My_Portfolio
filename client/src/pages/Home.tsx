import { Mail, Linkedin, Github, ExternalLink, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [expandedExperience, setExpandedExperience] = useState<string | null>(null);

  const toggleExperience = (id: string) => {
    setExpandedExperience(expandedExperience === id ? null : id);
  };

  const education = [
    {
      school: "Northeastern University",
      location: "Seattle, WA",
      degree: "Master of Professional Studies - Analytics | Applied Machine Intelligence",
      period: "Jan 2026 - Present",
      coursework: {
        "Data Analysis": ["Descriptive Statistics (Data Visualization)", "Inferential Statistics (Hypothesis testing, Confidence Intervals, Regression)", "Probability Theory", "Data Warehouse & Data Queries", "Business/Enterprise Analytics"],
        "Machine Learning & AI": ["Supervised Learning (Regression, Classification)", "Unsupervised Learning", "Deep Learning (Gen AI, Neural Networks, Transformers)", "Natural Language Processing", "Cloud Computing", "Computer Vision"]
      }
    },
    {
      school: "University of Washington",
      location: "Seattle, WA",
      degree: "Bachelor of Arts - Sociology & Informatics",
      period: "Sept 2020 - June 2024"
    }
  ];

  const experiences = [
    {
      id: "neu",
      titles: [
        { title: "Front Desk Assistant", period: "April 2026 - Present" },
        { title: "Proctor Assistant", period: "April 2026 - Present" }
      ],
      company: "Northeastern University",
      location: "Seattle, Washington",
      description: "",
      details: [
        "Coordinated 20+ campus events while administering data entry, operational records, and other database logs with 1000+ records",
        "Directed students, visitors, and faculty inquiries with campus resources to ensure a smooth and safe environment",
        "Assisted in analytics & project management graduate-level courses while providing IT/AV technical support"
      ],
      skills: ["Event Coordination", "Data Entry", "Customer Service", "IT Support"],
      logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663496153499/JkYwqsdgFrJuKUAT27FxvG/NEUlogo_a02ad9a9.png"
    },
    {
      id: "jdstellar",
      title: "E-Commerce & Operations Coordinator",
      company: "JD Stellar LLC",
      location: "Woodinville, Washington",
      period: "Mar 2025 - Aug 2025",
      description: "",
      details: [
        "Directed e-commerce operations and managed paid ads and email campaigns, driving a 10% increase in online sales and 16% increase in pageviews after launching our new Shopify retailer website",
        "Led Instagram marketing with Meta ads and influencer collaborations, securing a 7% monthly increase in social media engagement",
        "Built and organized an operational database infrastructure in Excel — integrating inventory tracking, order management, and fulfillment workflows into a unified spreadsheet system that automated data workflow across teams"
      ],
      skills: ["Database Organization", "Metric Analysis", "Operations Management", "Digital Marketing", "Social Media Marketing"],
      logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663496153499/JkYwqsdgFrJuKUAT27FxvG/Dantelle_D_Logo_White_e6371482-03a5-4911-ad4a-74bd4685ec82_2288491b.webp"
    },
    {
      id: "shinnfu",
      titles: [
        { title: "Digital Marketing Analyst Intern", period: "Dec 2024 - Mar 2025" },
        { title: "Digital Marketing & Sales Intern", period: "June 2023 - Aug 2023" }
      ],
      company: "Shinn Fu Company of America",
      location: "Redmond, Washington",
      description: "",
      details: [
        "Presented weekly KPI reports across all marketing channels using Google Analytics, highlighting patterns and opportunities that drove marketing strategy revisions",
        "Optimized campaign bids and targeted promotions resulting in a 20% increase in click rate, leveraging Google Trends for keyword research to achieve an overall of 13.5% increase in total sales",
        "Streamlined order processing and expanded market presence by scaling our automotive, kitchenware, and furniture product lines across Amazon, Shopify, and Home Depot Vendor Central"
      ],
      skills: ["Marketing Analysis", "Digital Marketing", "Order Processing", "Vendor Management"],
      logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663496153499/JkYwqsdgFrJuKUAT27FxvG/SFA-removebg-preview_a968afcb.png"
    },
    {
      id: "marketpros",
      title: "Client Engagement Manager",
      company: "MarketPros.AI",
      location: "Atlanta, Georgia",
      period: "Feb 2024 - June 2024",
      description: "",
      details: [
        "Led project management and weekly client meetings for marketing revisions, achieving 100% monthly client retention",
        "Conducted SEO audits and refined blog and newsletter campaigns, delivering an 18% increase in organic traffic across client websites and securing multiple top 5 organic rankings",
        "Recruited and screened top talent for our SEO, Web Design, and Video Graphics departments, strengthening the firm's internal teams"
      ],
      skills: ["Customer Relationship Management", "Digital Marketing", "Project Management", "Recruiting"],
      logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663496153499/JkYwqsdgFrJuKUAT27FxvG/mp_720eb2e7.webp"
    },
    {
      id: "uw",
      title: "UW Intramurals Official",
      company: "University of Washington",
      location: "Seattle, Washington",
      period: "Sept 2021 - Feb 2024",
      description: "",
      details: [
        "Officiated multi-sport competitions across volleyball, basketball, futsal, softball, flag football, and soccer at various high levels",
        "Independently resolved conflicts by creating a safe, enjoyable environment that elevated in-game experience for all participants"
      ],
      skills: ["Public Relations"],
      logo: "https://d2xsxph8kpxj0f.cloudfront.net/310519663496153499/JkYwqsdgFrJuKUAT27FxvG/UW_f4274f76.webp"
    }
  ];

  const skills = {
    "Programming Languages": ["Python", "R", "SQL"].sort(),
    "Technologies & Frameworks": ["Microsoft Office 365", "PrusaSlicer", "Tableau"].sort(),
    "Machine Learning": ["PyTorch", "Scikit-learn", "TensorFlow"].sort(),
    "Applications & Tools": ["Google Analytics", "Jungle Scout", "Mailchimp", "Meta Ads", "Monday CRM", "Shopify", "Slack", "WordPress"].sort(),
    "AI & LLMs": ["Anthropic", "Manus AI", "NotebookLM", "Notion", "OpenAI"].sort()
  };

  const certifications = [
    {
      title: "Data Analytics Professional Certificate",
      issuer: "Coursera",
      url: "https://www.coursera.org/account/accomplishments/specialization/4QF9XB95SF8Q"
    },
    {
      title: "Software Engineering & Data Management Learning",
      issuer: "Northeastern University",
      url: "https://northeastern.badges.parchment.com/public/credentials/bG6m0i0FRBicTmNNYZP8Vw?utm_source=linkedin_credentials"
    },
    {
      title: "Foundations of AI",
      issuer: "Northeastern University",
      url: "https://northeastern.badges.parchment.com/public/credentials/RkMblRNxR7SOUaQ2JoaAbw?utm_source=linkedin_credentials"
    }
  ];

  const projects = [
    {
      title: "X",
      description: "x",
      tags: ["x"]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-fuchsia-500 bg-clip-text text-transparent hover:opacity-60 hover:scale-110 transition-all duration-200 cursor-pointer">
              Wu
            </a>
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">ABOUT</a>
              <a href="#education" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">EDUCATION</a>
              <a href="#skills" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">SKILLS</a>
              <a href="#experience" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">EXPERIENCE</a>
              <a href="#projects" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">PROJECTS</a>
              <a href="#contact" className="text-slate-300 hover:text-white transition-colors text-sm font-medium">CONTACT</a>
            </div>
            <div className="flex items-center gap-4">
              <a href="mailto:jeremywuwuwu@gmail.com" className="text-slate-400 hover:text-white transition-colors">
                <Mail size={20} />
              </a>
              <a href="https://www.linkedin.com/in/jeremywuwuwu/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/Jeremywuwuwu?tab=repositories" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-cover bg-center relative flex items-center justify-center" style={{backgroundImage: "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663496153499/JkYwqsdgFrJuKUAT27FxvG/taipei-101-city-skyline-skyscraper-cityscape-night-time-5120x2880-5835_a5e5ccf7.webp')"}}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
            Hi, I'm Jeremy.
          </h1>
          <h2 className="text-base sm:text-lg lg:text-xl bg-gradient-to-r from-purple-400 via-purple-500 to-indigo-600 bg-clip-text text-transparent font-semibold mb-8 leading-relaxed">
            I conduct statistical analysis, transform insights into data visualizations, and apply machine intelligence to build ML models that deliver data-driven results.
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <a href="#projects" className="inline-block">
              <button className="border border-slate-600 text-white hover:bg-slate-800/50 px-8 py-6 text-lg font-semibold rounded-lg transition-colors">
                View My Work
              </button>
            </a>
            <a href="#contact" className="inline-block">
              <button className="border border-slate-600 text-white hover:bg-slate-800/50 px-8 py-6 text-lg font-semibold rounded-lg transition-colors">
                Let's Connect
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-slate-300 leading-relaxed">
              <p>
                I'm from Taiwan, and I'm currently based in Seattle, Washington. My passion for data analytics first took place in sports, competing and watching basketball and the NBA. I was fascinated how data collection and analysis can transform a team's performance: from player rotations to optimizing game plans. I experienced the evolution of NBA from an earlier era where teams focused on assembling "as many all-star players as possible" to a more data-driven approach that emphasizes on building balanced rosters with effective role players supporting a team's core. The growing influence of analytics has transformed how teams make strategic and in-game decisions, revealing that success now depends less on individual stardom and more on optimizing team dynamics through data-informed insights.
              </p>
              <p>
                Every number tells a story, and in today's era of technology and AI, those insights can be the difference between winning and losing a championship. In addition to my enthusiasm for sports analytics, I am also interested in making an impact in the healthcare, supply chain, and tech industry through my analytical skills.
              </p>
              <p>
                Beyond traditional statistical analysis, I also specialize in machine learning and natural language processing. From building predictive models to developing NLP systems that extract patterns from unstructured data, I am confident in my ability to apply machine intelligence across these domains, building data-driven solutions that produce measurable, real-world outcomes.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663496153499/JkYwqsdgFrJuKUAT27FxvG/IMG_5804_6bc2c005.webp" 
                alt="Jeremy Wu" 
                className="rounded-lg shadow-lg w-full max-w-xs object-cover mb-6"
              />
              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 w-full max-w-xs">
                <h3 className="text-lg font-bold text-white mb-4 text-center">Languages</h3>
                <div className="space-y-3">
                  <div className="text-slate-300">
                    <p className="font-semibold text-white">English & Mandarin Chinese</p>
                    <p className="text-sm text-slate-400">Native</p>
                  </div>
                  <div className="text-slate-300">
                    <p className="font-semibold text-white">Cantonese</p>
                    <p className="text-sm text-slate-400">Fluent</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Education</h2>
          <div className="space-y-6">
            {education.map((edu, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-slate-600 transition-colors">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{edu.school}</h3>
                    <p className="text-purple-400 font-semibold mb-1">{edu.degree}</p>
                    <p className="text-slate-400 text-sm">{edu.location} • {edu.period}</p>
                  </div>
                  <img 
                    src={idx === 0 ? "https://d2xsxph8kpxj0f.cloudfront.net/310519663496153499/JkYwqsdgFrJuKUAT27FxvG/NEUlogo_a02ad9a9.png" : "https://d2xsxph8kpxj0f.cloudfront.net/310519663496153499/JkYwqsdgFrJuKUAT27FxvG/UW_ddcb9c93.webp"}
                    alt={edu.school}
                    className="w-16 h-16 object-contain ml-4"
                  />
                </div>
                {edu.coursework && (
                  <div className="mt-4 pt-4 border-t border-slate-700">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {Object.entries(edu.coursework).map(([category, courses]) => (
                        <div key={category} className="bg-slate-900/40 border border-slate-700/60 rounded-lg p-3 hover:border-purple-500/40 transition-colors">
                          <p className="text-xs font-semibold text-purple-300 mb-2 uppercase tracking-wider">{category}</p>
                          <ul className="space-y-1">
                            {courses.map((course, cidx) => (
                              <li key={cidx} className="text-xs text-slate-300 flex items-start">
                                <span className="text-purple-400/60 mr-2">▸</span>
                                <span>{course}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Certifications Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Technical Skills & Certifications</h2>
          
          <div className="mb-16">
            <div className="grid md:grid-cols-2 gap-8">
              {Object.entries(skills).map(([category, skillList]) => (
                <div key={category} className="bg-slate-800/50 border border-slate-700 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-purple-400 mb-4">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill) => (
                      <span key={skill} className="bg-slate-700/50 text-slate-200 px-3 py-2 rounded-md text-sm border border-slate-600 hover:border-purple-500/50 transition-colors">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-16">
            <div className="grid md:grid-cols-3 gap-6">
              {certifications.map((cert, idx) => (
                <a
                  key={idx}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <div className="bg-gradient-to-br from-purple-900/40 to-indigo-900/40 border border-purple-500/30 rounded-lg p-6 hover:border-purple-400/60 transition-all hover:shadow-lg hover:shadow-purple-500/20 h-full flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">{cert.title}</h3>
                      <p className="text-purple-400 text-sm mb-4">{cert.issuer}</p>
                    </div>
                    <div className="flex items-center text-purple-400 text-sm group-hover:text-purple-300 transition-colors">
                      View Credential <ExternalLink size={14} className="ml-2" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">Professional Experience</h2>
          <div className="space-y-6">
            {experiences.map((exp) => (
              <div key={exp.id} className="bg-slate-800/50 border border-slate-700 rounded-lg overflow-hidden hover:border-slate-600 transition-colors">
                <button
                  onClick={() => toggleExperience(exp.id)}
                  className="w-full p-6 text-left hover:bg-slate-800/80 transition-colors"
                >
                  <div className="flex items-start justify-between relative">
                    <div className="absolute top-6 right-6 w-16 h-16 opacity-20 hover:opacity-40 transition-opacity">
                      <img src={exp.logo} alt={exp.company} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1">
                      {exp.titles ? (
                        <>
                          <h3 className="text-xl font-bold text-white mb-2">{exp.titles[0].title}</h3>
                          <p className="text-slate-400 text-sm mb-3">{exp.titles[0].period}</p>
                          <h3 className="text-xl font-bold text-white mb-2">{exp.titles[1].title}</h3>
                          <p className="text-slate-400 text-sm mb-3">{exp.titles[1].period}</p>
                        </>
                      ) : (
                        <>
                          <h3 className="text-xl font-bold text-white mb-2">{exp.title}</h3>
                          <p className="text-slate-400 text-sm mb-3">{exp.period}</p>
                        </>
                      )}
                      <p className="text-purple-400 font-semibold">{exp.company} • {exp.location}</p>
                    </div>
                    <div className="text-slate-400 ml-4">
                      {expandedExperience === exp.id ? "−" : "+"}
                    </div>
                  </div>
                </button>
                
                {expandedExperience === exp.id && (
                  <div className="px-6 pb-6 border-t border-slate-700 pt-4">
                    <p className="text-slate-300 mb-4">{exp.description}</p>
                    {exp.details.length > 0 && (
                      <ul className="space-y-2 mb-6">
                        {exp.details.map((detail, idx) => (
                          <li key={idx} className="text-slate-300 flex items-start">
                            <span className="text-purple-400 mr-3 mt-1">•</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {exp.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span key={skill} className="bg-slate-900/80 text-slate-300 px-3 py-2 rounded-md text-sm border border-purple-700/60 hover:border-purple-600 transition-colors shadow-sm shadow-purple-900/30">
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">My Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <div key={idx} className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/10">
                <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-slate-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs border border-purple-500/30">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 mt-4">
                  <button className="text-purple-400 hover:text-purple-300 text-sm font-medium">
                    View Details <ExternalLink size={16} className="ml-2 inline" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-cover bg-center relative" style={{backgroundImage: "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663496153499/JkYwqsdgFrJuKUAT27FxvG/worldbg_a2c778e5.webp')"}}>        <div className="absolute inset-0 bg-slate-950/85"></div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-6">Let's Get in Touch</h2>
          <p className="text-slate-300 text-lg mb-12">
            Please reach out with any ideas — I love to discuss new possibilities and collaborate on projects that sparks curiosity!
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a href="mailto:jeremywuwuwu@gmail.com" className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-purple-500/50 transition-all group">
              <Mail className="w-8 h-8 text-purple-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-white font-semibold mb-2">Email</h3>
              <p className="text-slate-300 text-sm text-center">jeremywuwuwu@gmail.com</p>
            </a>
            
            <a href="https://www.linkedin.com/in/jeremywuwuwu/" target="_blank" rel="noopener noreferrer" className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-purple-500/50 transition-all group">
              <Linkedin className="w-8 h-8 text-purple-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-white font-semibold mb-2">LinkedIn</h3>
              <p className="text-slate-300 text-sm">Connect with me</p>
            </a>
            
            <a href="https://github.com/Jeremywuwuwu?tab=repositories" target="_blank" rel="noopener noreferrer" className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 hover:border-purple-500/50 transition-all group">
              <Github className="w-8 h-8 text-purple-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="text-white font-semibold mb-2">GitHub</h3>
              <p className="text-slate-300 text-sm">View my projects</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center text-slate-400">
          <p>© 2026 Jeremy Wu. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
