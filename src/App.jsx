
import React, { useState, useEffect } from "react";
import {
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Download,
  ArrowUpRight,
  X,
  Menu,
  Code,
  Database,
  Brain,
  Cpu,
  Globe,
  TrendingUp,
  Sigma,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Index" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "blogs", label: "Writing" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

const SKILLS = [
  {
    group: "Generative AI & RAG",
    items: [
      { name: "Generative AI", icon: Brain },
      { name: "Large Language Models", icon: Globe },
      { name: "Retrieval-Augmented Generation", icon: Database },
      { name: "LangChain", icon: Code },
      { name: "FAISS & Vector Search", icon: Database },
    ],
  },
  {
    group: "Machine Learning & Research",
    items: [
      { name: "Machine Learning", icon: Brain },
      { name: "Deep Learning", icon: Cpu },
      { name: "Computer Vision", icon: Globe },
      { name: "Reinforcement Learning", icon: TrendingUp },
      { name: "Model Evaluation", icon: Sigma },
    ],
  },
  {
    group: "Engineering & Data",
    items: [
      { name: "Python", icon: Code },
      { name: "PyTorch", icon: Cpu },
      { name: "FastAPI", icon: Code },
      { name: "React", icon: Globe },
      { name: "SQL", icon: Database },
    ],
  },
];

const PROJECTS = [
  {
    id: 1,
    title: "Rice Leaf AI",
    subtitle: "Computer Vision + RAG",
    description:
      "An AI-powered platform for rice leaf disease detection and farmer assistance.",
    tech: [
      "EfficientNet-B3",
      "PyTorch",
      "RAG",
      "FAISS",
      "MMR",
      "Cross-Encoder",
      "Groq",
      "FastAPI",
      "React",
    ],
    image: "/images/rice-leaf-ai.png",
    details:
      "Built a rice leaf disease classification workflow using EfficientNet-B3 with confidence scoring and out-of-distribution detection. Integrated a retrieval-augmented generation pipeline using FAISS, MMR retrieval, cross-encoder reranking and Groq-powered responses grounded in a curated agricultural knowledge base.",
    link: "https://lnkd.in/g_HbfWyd",
    demo: "https://lnkd.in/gNKbNGgd",
  },
  {
    id: 2,
    title: "CRM AI Agent",
    subtitle: "LLM + Natural-language-to-SQL",
    description:
      "An AI-powered CRM for querying customer data and creating personalized email campaigns using natural language.",
    tech: ["Python", "FastAPI", "React", "SQL", "LLMs", "SendGrid"],
    image: "/images/crm-ai-analytics.png",
    details:
      "Developed an AI-powered CRM that accepts CSV and Excel customer datasets, translates natural-language questions into SQL, retrieves customer insights, and supports personalized email campaign generation. Includes campaign preview and sending through SendGrid, plus CSV, Excel and JSON exports.",
    link: "https://lnkd.in/ghztYq7q",
    demo: "https://lnkd.in/gsKYCctj",
  },
  {
    id: 3,
    title: "E-Commerce Customer Segmentation & Power BI Dashboard",
    subtitle: "RFM Analysis + K-Means + Business Intelligence",
    description:
      "An end-to-end retail customer segmentation workflow with behavioral analysis, customer personas and an interactive Power BI dashboard.",
    tech: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "K-Means",
      "RFM Analysis",
      "PCA",
      "Power BI",
      "Data Visualization",
    ],
    image:
      "https://raw.githubusercontent.com/AkshayShetty7/Customer-Segmentation-Personalized-Marketing-in-Retail/main/Screenshots/homepage.png",
    details:
      "Built a customer segmentation pipeline using the Online Retail dataset. Cleaned transaction data, engineered RFM and behavioral features, standardized the data, evaluated cluster counts from K=3 to K=6, and used K-Means clustering with PCA visualization. Analyzed segment profiles and translated the findings into customer personas and marketing recommendations, presented through a multi-page Power BI dashboard.",
    link: "https://github.com/AkshayShetty7/Customer-Segmentation-Personalized-Marketing-in-Retail",
  },
];

const BLOGS = [
  {
    id: 1,
    title:
      "Beyond Accuracy: How ROC-AUC Reveals the True Power of Your Model",
    excerpt:
      "Why ROC-AUC is a better performance metric than raw accuracy, explained simply.",
    date: "Sep 30, 2025",
    readTime: "5 min read",
    image:
      "https://cdn.prod.website-files.com/660ef16a9e0687d9cc27474a/662c42679571ef35419c9968_64760779d5dc484958a3f917_classification_metrics_017-min.png",
    tags: ["Machine Learning", "Model Evaluation", "ROC-AUC"],
    link: "https://dev.to/akshay_shetty_686041/from-toy-boxes-to-code-a-simple-intro-to-roc-auc-omf",
  },
];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("");

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (!target) return;

    setActiveSection(id);
    setIsMenuOpen(false);

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // Desktop scrolls inside main. Mobile scrolls the document.
  useEffect(() => {
    const scroller = document.querySelector(
      "main[data-section-scroller]"
    );

    if (!scroller) return;

    const updateActiveSection = () => {
      const isDesktop = window.matchMedia(
        "(min-width: 1024px)"
      ).matches;

      const scrollerTop = isDesktop
        ? scroller.getBoundingClientRect().top
        : 0;

      let closestId = NAV_ITEMS[0].id;
      let closestDistance = Infinity;

      NAV_ITEMS.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (!section) return;

        const sectionTop =
          section.getBoundingClientRect().top;

        const distance = Math.abs(sectionTop - scrollerTop);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestId = id;
        }
      });

      setActiveSection((current) =>
        current === closestId ? current : closestId
      );
    };

    scroller.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    updateActiveSection();

    return () => {
      scroller.removeEventListener(
        "scroll",
        updateActiveSection
      );

      window.removeEventListener(
        "scroll",
        updateActiveSection
      );

      window.removeEventListener(
        "resize",
        updateActiveSection
      );
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://formspree.io/f/xrbrgyyl",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      setFormStatus(
        response.ok
          ? "Message sent — thank you."
          : "Message could not be sent. Please try again."
      );

      if (response.ok) {
        setFormData({
          name: "",
          email: "",
          message: "",
        });
      }
    } catch {
      setFormStatus(
        "Network error. Please try again or email me directly."
      );
    }
  };

  const sectionClass =
    "box-border min-h-[calc(100svh-65px)] lg:h-screen lg:min-h-screen snap-start snap-always overflow-y-auto px-6 lg:px-16 py-10 lg:py-16 border-b border-[#E4E4E2]";

  return (
    <div
      className="min-h-screen bg-white text-[#111111]"
      style={{
        fontFamily:
          "'Inter', ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap');

        .font-display {
          font-family: 'Fraunces', ui-serif, Georgia, serif;
        }

        ::selection {
          background: #111111;
          color: #ffffff;
        }

        @media (max-width: 1023px) {
          html {
            scroll-behavior: smooth;
          }

          body {
            overflow-x: hidden;
          }

          main[data-section-scroller] {
            height: auto;
            overflow: visible;
          }

          main[data-section-scroller] section {
            scroll-margin-top: 65px;
            overflow: visible;
            justify-content: flex-start;
          }
        }

        @media (min-width: 1024px) {
          main[data-section-scroller] section {
            scroll-margin-top: 0;
          }
        }
      `}</style>

      {/* MOBILE TOP BAR */}
      <div className="lg:hidden sticky top-0 z-50 bg-white border-b border-[#E4E4E2] flex items-center justify-between px-6 py-4">
        <button
          onClick={() => scrollToSection("home")}
          className="font-display text-lg tracking-tight"
        >
          Akshay Shetty
        </button>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-white pt-20 px-6 overflow-y-auto">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="flex items-baseline gap-4 py-4 border-b border-[#E4E4E2] text-left"
              >
                <span className="text-xs text-[#9A9A96] tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <span className="text-xl font-display">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>
        </div>
      )}

      <div className="lg:flex">
        {/* DESKTOP SIDEBAR */}
        <aside className="hidden lg:flex lg:flex-col lg:justify-between lg:w-[320px] lg:h-screen lg:sticky lg:top-0 border-r border-[#E4E4E2] px-10 py-12">
          <div>
            <button
              onClick={() => scrollToSection("home")}
              className="block text-left"
            >
              <span className="font-display text-2xl tracking-tight leading-tight whitespace-nowrap block">
                Akshay Shetty
              </span>
            </button>

            <p className="text-sm text-[#54545A] mt-3 leading-relaxed">
              AI Developer | Published Researcher | 2×
              Anthropic Claude Certified Developer | GenAI,
              Agentic AI & RAG
            </p>

            <nav className="mt-12 flex flex-col gap-0.5">
              {NAV_ITEMS.map((item, idx) => {
                const active = activeSection === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="group flex items-baseline gap-4 py-2 text-left"
                  >
                    <span
                      className={`text-xs tabular-nums transition-colors ${
                        active
                          ? "text-[#111111]"
                          : "text-[#B4B4B0]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`text-sm transition-colors ${
                        active
                          ? "text-[#111111] font-medium"
                          : "text-[#8A8A86] group-hover:text-[#111111]"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com/AkshayShetty7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#54545A] hover:text-[#111111] transition-colors"
            >
              <Github className="w-[18px] h-[18px]" />
            </a>

            <a
              href="https://www.linkedin.com/in/akshay-shetty-25b3a624a/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#54545A] hover:text-[#111111] transition-colors"
            >
              <Linkedin className="w-[18px] h-[18px]" />
            </a>

            <a
              href="mailto:akshayshetty747@gmail.com"
              aria-label="Email"
              className="text-[#54545A] hover:text-[#111111] transition-colors"
            >
              <Mail className="w-[18px] h-[18px]" />
            </a>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main
          data-section-scroller
          className="w-full min-w-0 h-auto overflow-visible scroll-smooth lg:flex-1 lg:h-screen lg:overflow-y-auto lg:overscroll-contain lg:snap-y lg:snap-mandatory"
        >
          {/* HOME */}
          <section
            id="home"
            className={`${sectionClass} flex items-center justify-center`}
          >
            <div className="w-full grid lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)] gap-10 xl:gap-16 items-center">
              <div>
                <h1 className="font-display text-[2.6rem] leading-[1.1] sm:text-6xl sm:leading-[1.05] tracking-tight max-w-2xl">
                  Building AI systems with Generative AI,
                  RAG and machine learning.
                </h1>

                <p className="text-[#54545A] text-lg leading-relaxed max-w-xl mt-6">
                  I develop LLM-powered applications,
                  retrieval-augmented generation pipelines
                  and machine learning solutions—from model
                  development to usable web applications.
                </p>

                <div className="flex flex-wrap gap-3 mt-10">
                  <button
                    onClick={() => scrollToSection("projects")}
                    className="px-6 py-3 bg-[#111111] text-white text-sm font-medium hover:bg-[#2A2A2A] transition-colors"
                  >
                    View projects
                  </button>

                  <button
                    onClick={() => scrollToSection("contact")}
                    className="px-6 py-3 border border-[#111111] text-sm font-medium hover:bg-[#111111] hover:text-white transition-colors"
                  >
                    Get in touch
                  </button>
                </div>
              </div>

              <div className="w-full max-w-[390px] mx-auto lg:ml-auto lg:mr-0">
                <img
                  src="/images/Akshay_Photo.png"
                  alt="Akshay Shetty, AI Developer"
                  className="w-full aspect-[4/5] object-cover object-center grayscale-[15%] border border-[#E4E4E2]"
                  loading="eager"
                />

                <p className="mt-3 text-xs tracking-wide text-[#8A8A86] uppercase">
                  Akshay Shetty · AI Developer
                </p>
              </div>
            </div>
          </section>

          {/* ABOUT */}
          <section
            id="about"
            className={`${sectionClass} flex flex-col items-center justify-center`}
          >
            <SectionLabel index="01" label="About" />

            <div className="w-full max-w-5xl mx-auto grid sm:grid-cols-[1fr_2fr] gap-8 mt-6">
              <h2 className="font-display text-2xl sm:text-3xl tracking-tight">
                Research-driven AI. Built for real use.
              </h2>

              <div className="space-y-5 text-[#33333A] text-[1.05rem] leading-relaxed max-w-xl">
                <p>
                  I build Generative AI applications, RAG
                  pipelines and agentic workflows using
                  Python, LangChain, vector search and modern
                  LLM platforms.
                </p>

                <p>
                  Anthropic Claude Certified Developer
                  (Foundations), with hands-on project
                  experience across LLM applications,
                  retrieval and AI-assisted workflows.
                </p>

                <p>
                  Co-author of a peer-reviewed research paper
                  published in Scientific Reports on
                  explainable, resilience-based reinforcement
                  learning for laboratory-scale batch reactor
                  control.
                </p>
              </div>
            </div>
          </section>

          {/* SKILLS */}
          <section
            id="skills"
            className={`${sectionClass} flex flex-col items-center justify-center`}
          >
            <SectionLabel index="02" label="Skills" />

            <div className="w-full max-w-5xl mx-auto grid sm:grid-cols-3 gap-x-8 gap-y-10 mt-6">
              {SKILLS.map((group) => (
                <div key={group.group}>
                  <h3 className="text-sm font-medium text-[#8A8A86] mb-4">
                    {group.group}
                  </h3>

                  <ul className="space-y-3">
                    {group.items.map(({ name, icon: Icon }) => (
                      <li
                        key={name}
                        className="flex items-center gap-3"
                      >
                        <Icon
                          className="w-4 h-4 text-[#111111] flex-shrink-0"
                          strokeWidth={1.6}
                        />

                        <span className="text-[15px] text-[#222226]">
                          {name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* PROJECTS */}
          <section
            id="projects"
            className={`${sectionClass} flex flex-col items-center justify-center`}
          >
            <SectionLabel index="03" label="Projects" />

            <div className="w-full max-w-5xl mx-auto mt-6 divide-y divide-[#E4E4E2] border-t border-[#E4E4E2]">
              {PROJECTS.map((project) => (
                <button
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group w-full flex items-center gap-4 sm:gap-6 py-6 text-left"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 overflow-hidden border border-[#E4E4E2] bg-[#F6F6F5]">
                    <img
                      src={project.image}
                      alt=""
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#8A8A86] mb-1">
                      {project.subtitle}
                    </p>

                    <h3 className="font-display text-lg sm:text-xl leading-snug group-hover:underline decoration-[#B4B4B0] underline-offset-4">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#54545A] mt-1 hidden sm:block">
                      {project.description}
                    </p>
                  </div>

                  <ArrowUpRight className="w-5 h-5 text-[#B4B4B0] group-hover:text-[#111111] transition-colors flex-shrink-0" />
                </button>
              ))}
            </div>
          </section>

          {/* BLOGS */}
          <section
            id="blogs"
            className={`${sectionClass} flex flex-col items-center justify-center`}
          >
            <SectionLabel index="04" label="Writing" />

            <div className="w-full max-w-5xl mx-auto mt-6 divide-y divide-[#E4E4E2] border-t border-[#E4E4E2]">
              {BLOGS.map((blog) => (
                <button
                  key={blog.id}
                  onClick={() => setSelectedBlog(blog)}
                  className="group w-full flex items-center gap-4 sm:gap-6 py-6 text-left"
                >
                  <div className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 overflow-hidden border border-[#E4E4E2] bg-[#F6F6F5]">
                    <img
                      src={blog.image}
                      alt=""
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#8A8A86] mb-1">
                      {blog.date} · {blog.readTime}
                    </p>

                    <h3 className="font-display text-lg sm:text-xl leading-snug group-hover:underline decoration-[#B4B4B0] underline-offset-4">
                      {blog.title}
                    </h3>
                  </div>

                  <ArrowUpRight className="w-5 h-5 text-[#B4B4B0] group-hover:text-[#111111] transition-colors flex-shrink-0" />
                </button>
              ))}
            </div>
          </section>

          {/* RESUME */}
          <section
            id="resume"
            className={`${sectionClass} flex flex-col items-center justify-center`}
          >
            <SectionLabel index="05" label="Resume" />

            <div className="w-full max-w-5xl mx-auto mt-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
              <p className="text-[#54545A] text-[1.05rem] leading-relaxed max-w-md">
                A complete summary of my experience,
                education, and projects — one PDF, kept
                current.
              </p>

              <a
                href="/Resume.pdf?v=3"
                download="Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-white text-sm font-medium hover:bg-[#2A2A2A] transition-colors flex-shrink-0 w-fit"
              >
                <Download className="w-4 h-4" />
                Download resume
              </a>
            </div>
          </section>

          {/* CONTACT */}
          <section
            id="contact"
            className={`${sectionClass} flex flex-col items-center justify-center`}
          >
            <SectionLabel index="06" label="Contact" />

            <h2 className="font-display text-2xl sm:text-3xl tracking-tight mt-6 w-full max-w-5xl">
              Interested in GenAI, applied machine learning
              or research collaboration? Let’s connect.
            </h2>

            <form
              onSubmit={handleSubmit}
              className="mt-10 w-full max-w-2xl space-y-8"
            >
              <FormField
                label="Name"
                type="text"
                value={formData.name}
                onChange={(v) =>
                  setFormData({ ...formData, name: v })
                }
              />

              <FormField
                label="Email"
                type="email"
                value={formData.email}
                onChange={(v) =>
                  setFormData({ ...formData, email: v })
                }
              />

              <FormField
                label="Message"
                textarea
                value={formData.message}
                onChange={(v) =>
                  setFormData({ ...formData, message: v })
                }
              />

              <button
                type="submit"
                className="px-6 py-3 bg-[#111111] text-white text-sm font-medium hover:bg-[#2A2A2A] transition-colors"
              >
                Send message
              </button>

              {formStatus && (
                <p className="text-sm text-[#54545A]">
                  {formStatus}
                </p>
              )}
            </form>

            <footer className="mt-auto pt-8 w-full max-w-5xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#8A8A86]">
              <p>© 2026 Akshay Shetty. All rights reserved.</p>

              <div className="flex gap-5 lg:hidden">
                <a
                  href="https://github.com/AkshayShetty7"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/akshay-shetty-25b3a624a/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>

                <a href="mailto:akshayshetty747@gmail.com">
                  Email
                </a>
              </div>
            </footer>
          </section>
        </main>
      </div>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <Modal onClose={() => setSelectedProject(null)}>
          <img
            src={selectedProject.image}
            alt=""
            className="w-full h-56 sm:h-64 object-cover grayscale"
          />

          <div className="p-6 sm:p-8">
            <p className="text-xs text-[#8A8A86] mb-2">
              {selectedProject.subtitle}
            </p>

            <h3 className="font-display text-2xl sm:text-3xl tracking-tight mb-4">
              {selectedProject.title}
            </h3>

            <p className="text-[#33333A] leading-relaxed mb-6">
              {selectedProject.details}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 border border-[#E4E4E2] text-xs text-[#54545A]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-white text-sm font-medium hover:bg-[#2A2A2A] transition-colors"
              >
                <Github className="w-4 h-4" />
                View source
              </a>

              {selectedProject.demo && (
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#111111] text-sm font-medium hover:bg-[#111111] hover:text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live demo
                </a>
              )}
            </div>
          </div>
        </Modal>
      )}

      {/* BLOG MODAL */}
      {selectedBlog && (
        <Modal onClose={() => setSelectedBlog(null)}>
          <img
            src={selectedBlog.image}
            alt=""
            className="w-full h-56 sm:h-64 object-cover grayscale"
          />

          <div className="p-6 sm:p-8">
            <p className="text-xs text-[#8A8A86] mb-2">
              {selectedBlog.date} · {selectedBlog.readTime}
            </p>

            <h3 className="font-display text-2xl sm:text-3xl tracking-tight mb-4">
              {selectedBlog.title}
            </h3>

            <p className="text-[#33333A] leading-relaxed mb-6">
              {selectedBlog.excerpt}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {selectedBlog.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 border border-[#E4E4E2] text-xs text-[#54545A]"
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={selectedBlog.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-white text-sm font-medium hover:bg-[#2A2A2A] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Read full post
            </a>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* REUSABLE COMPONENTS */

function SectionLabel({ index, label }) {
  return (
    <div className="flex items-baseline gap-3">
      <span className="text-xs text-[#B4B4B0] tabular-nums">
        {index}
      </span>

      <span className="text-xs text-[#8A8A86] uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
}

function FormField({
  label,
  type = "text",
  value,
  onChange,
  textarea = false,
}) {
  return (
    <label className="block">
      <span className="block text-xs text-[#8A8A86] mb-2">
        {label}
      </span>

      {textarea ? (
        <textarea
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          className="w-full bg-transparent border-b border-[#D4D4D2] focus:border-[#111111] outline-none py-2 text-[#111111] resize-none transition-colors"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          className="w-full bg-transparent border-b border-[#D4D4D2] focus:border-[#111111] outline-none py-2 text-[#111111] transition-colors"
        />
      )}
    </label>
  );
}

function Modal({ children, onClose }) {
  return (
    <div
      className="fixed inset-0 bg-[#111111]/70 z-50 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-white max-w-xl w-full max-h-[88vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-white/90 border border-[#E4E4E2] hover:bg-[#111111] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {children}
      </div>
    </div>
  );
}
