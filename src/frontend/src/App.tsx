import { Card, CardContent } from "@/components/ui/card";
import { Menu, X } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiGithub, SiInstagram, SiLinkedin, SiX } from "react-icons/si";

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "PROJECTS", href: "#projects" },
  { label: "BLOG", href: "#blog" },
  { label: "CONTACT", href: "#contact" },
];

const PROJECTS = [
  {
    title: "Portfolio Website",
    description:
      "A fully responsive personal portfolio built with React and Tailwind CSS, featuring smooth animations and a modern design.",
    image: "/assets/generated/project-webdev.dim_600x400.jpg",
    tag: "React · Tailwind",
  },
  {
    title: "Task Manager App",
    description:
      "A mobile-first productivity app with drag-and-drop task management, color-coded priorities, and real-time sync.",
    image: "/assets/generated/project-mobile.dim_600x400.jpg",
    tag: "React Native · Firebase",
  },
  {
    title: "Analytics Dashboard",
    description:
      "An interactive data dashboard for business metrics with charts, filters, and exportable reports for team insights.",
    image: "/assets/generated/project-dashboard.dim_600x400.jpg",
    tag: "D3.js · TypeScript",
  },
];

function Header() {
  const [activeSection, setActiveSection] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveSection(href);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow duration-300 ${
        scrolled ? "shadow-lg" : ""
      }`}
      style={{ backgroundColor: "oklch(0.28 0.022 220)" }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#home"
          className="text-white font-bold text-xl tracking-tight hover:opacity-90 transition-opacity"
          data-ocid="nav.link"
        >
          Meri Pehli Website
        </a>

        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid={`nav.${link.label.toLowerCase()}.link`}
              onClick={() => handleNavClick(link.href)}
              className={`text-xs font-semibold tracking-widest uppercase transition-colors duration-200 ${
                activeSection === link.href
                  ? "text-white border-b-2 pb-0.5"
                  : "text-white/60 hover:text-white"
              }`}
              style={
                activeSection === link.href
                  ? { borderColor: "oklch(0.50 0.19 257)" }
                  : {}
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="md:hidden text-white/80 hover:text-white p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden px-6 pb-4 flex flex-col gap-3"
          style={{ backgroundColor: "oklch(0.24 0.022 220)" }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleNavClick(link.href)}
              data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
              className={`text-xs font-semibold tracking-widest uppercase py-2 transition-colors ${
                activeSection === link.href
                  ? "text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </motion.div>
      )}
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="pt-16"
      style={{ backgroundColor: "oklch(0.965 0.008 230)" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          <motion.div
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h1
              className="font-extrabold leading-tight tracking-tight mb-4"
              style={{
                fontSize: "clamp(3rem, 7vw, 4.5rem)",
                color: "oklch(0.18 0.012 240)",
                letterSpacing: "-0.03em",
              }}
            >
              Hello World
            </h1>
            <p
              className="font-medium mb-8"
              style={{
                fontSize: "clamp(1.4rem, 3.5vw, 2rem)",
                color: "oklch(0.52 0.012 240)",
                lineHeight: 1.4,
              }}
            >
              यह मेरी पहली वेबसाइट है
            </p>
            <a
              href="#about"
              data-ocid="hero.primary_button"
              className="inline-block font-semibold px-8 py-3 rounded-lg text-base text-white shadow-sm transition-opacity hover:opacity-90"
              style={{ backgroundColor: "oklch(0.50 0.19 257)" }}
            >
              Learn More About Me
            </a>
          </motion.div>

          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <div
              className="relative rounded-full overflow-hidden"
              style={{
                width: "clamp(220px, 30vw, 320px)",
                height: "clamp(220px, 30vw, 320px)",
                border: "5px solid white",
                boxShadow: "0 6px 32px 0 rgba(36,50,58,0.18)",
              }}
            >
              <img
                src="/assets/generated/avatar-portrait.dim_400x400.jpg"
                alt="Profile portrait"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WelcomeSection() {
  return (
    <section id="about" className="bg-white py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="font-bold mb-6"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.25rem)",
              color: "oklch(0.18 0.012 240)",
            }}
          >
            Welcome!
          </h2>
          <div
            className="w-12 h-1 rounded-full mb-6"
            style={{ backgroundColor: "oklch(0.50 0.19 257)" }}
          />
          <p
            className="max-w-2xl"
            style={{
              fontSize: "1.0625rem",
              color: "oklch(0.42 0.012 240)",
              lineHeight: 1.7,
            }}
          >
            नमस्ते! This is my first website — a place where I share my journey,
            projects, and thoughts. I&apos;m passionate about building beautiful
            digital experiences and learning something new every day. Whether
            you&apos;re here to explore my work or just say hi, I&apos;m glad
            you stopped by. Feel free to look around and get in touch!
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-20 md:py-24"
      style={{ backgroundColor: "oklch(0.965 0.008 230)" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2
            className="font-bold mb-4"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 2.25rem)",
              color: "oklch(0.18 0.012 240)",
            }}
          >
            Featured Projects
          </h2>
          <div
            className="w-12 h-1 rounded-full"
            style={{ backgroundColor: "oklch(0.50 0.19 257)" }}
          />
        </motion.div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-7"
          data-ocid="projects.list"
        >
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              data-ocid={`projects.item.${index + 1}`}
            >
              <Card className="overflow-hidden border-border shadow-card hover:shadow-lg transition-shadow duration-300 h-full bg-card">
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <CardContent className="p-6">
                  <span
                    className="text-xs font-semibold uppercase tracking-wider px-2 py-1 rounded"
                    style={{
                      backgroundColor: "oklch(0.92 0.04 257)",
                      color: "oklch(0.42 0.16 257)",
                    }}
                  >
                    {project.tag}
                  </span>
                  <h3
                    className="font-bold mt-3 mb-2"
                    style={{
                      fontSize: "1.125rem",
                      color: "oklch(0.18 0.012 240)",
                    }}
                  >
                    {project.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.9375rem",
                      color: "oklch(0.48 0.012 240)",
                      lineHeight: 1.6,
                    }}
                  >
                    {project.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      id="contact"
      className="py-12 md:py-16"
      style={{ backgroundColor: "oklch(0.28 0.022 220)" }}
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-white font-bold text-xl mb-6 tracking-tight">
          Meri Pehli Website
        </p>

        <nav
          className="flex flex-wrap justify-center gap-5 mb-8"
          aria-label="Footer navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid={`footer.${link.label.toLowerCase()}.link`}
              className="text-xs font-semibold uppercase tracking-widest text-white/50 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex justify-center gap-5 mb-8">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            data-ocid="footer.github.link"
            className="text-white/50 hover:text-white transition-colors"
          >
            <SiGithub size={22} />
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            data-ocid="footer.twitter.link"
            className="text-white/50 hover:text-white transition-colors"
          >
            <SiX size={22} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            data-ocid="footer.linkedin.link"
            className="text-white/50 hover:text-white transition-colors"
          >
            <SiLinkedin size={22} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            data-ocid="footer.instagram.link"
            className="text-white/50 hover:text-white transition-colors"
          >
            <SiInstagram size={22} />
          </a>
        </div>

        <p className="text-white/50 text-sm mb-6">hello@meripehliwebsite.com</p>

        <div className="border-t border-white/10 pt-6">
          <p className="text-white/30 text-sm">
            © {year}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white/60 transition-colors"
            >
              Built with ❤️ using caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <WelcomeSection />
        <ProjectsSection />
      </main>
      <Footer />
    </div>
  );
}
