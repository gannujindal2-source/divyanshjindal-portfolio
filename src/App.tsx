import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Mail, Download, ExternalLink, Copy, Check } from 'lucide-react';
import { useTypewriter } from './hooks/useTypewriter';

// Video URL
const VIDEO_SRC = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_041744_63efcd78-bf7d-4039-99e2-2461e8a61903.mp4';

// Fallback gradient colors
const GRADIENT_CSS = 'linear-gradient(135deg, #1e40af 0%, #7c3aed 50%, #06b6d4 100%)';

// Typed text segments
const HERO_TEXTS = [
  "Divyansh Jindal",
  "Creative Developer",
  "Building the future, one line at a time"
];

const About_TEXTS = [
  "About Me",
  "Who am I?",
  "The story behind the code"
];

const ProjectItem = ({ title, description, tech, demo, code }: {
  title: string;
  description: string;
  tech: string[];
  demo?: string;
  code?: string;
}) => {
  return (
    <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 hover:border-gray-700 transition-colors">
      <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
      <p className="text-gray-400 mb-4">{description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map(t => (
          <span key={t} className="px-3 py-1 text-sm rounded-full bg-blue-500/20 text-blue-400">
            {t}
          </span>
        ))}
      </div>
      <div className="flex gap-3">
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
          >
            <ExternalLink size={16} />
            Demo
          </a>
        )}
        {code && (
          <a
            href={code}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-gray-300 rounded-full hover:bg-gray-700 transition-colors"
          >
            <ExternalLink size={16} />
            Code
          </a>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prevXRef = useRef<number | null>(null);

  const heroTypewriter = useTypewriter(HERO_TEXTS, 38, 600);
  const aboutTypewriter = useTypewriter(ABOUT_TEXTS, 38, 600);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!videoRef.current || !prevXRef.current) {
        prevXRef.current = e.clientX;
        return;
      }

      const delta = e.clientX - prevXRef.current;
      const sensitivity = 0.8;
      const video = videoRef.current;
      const newTime = Math.max(0, Math.min(video.duration - 0.1, video.currentTime + (delta * sensitivity / 1000)));

      video.currentTime = newTime;
      prevXRef.current = e.clientX;
    };

    const handleMouseLeave = () => {
      prevXRef.current = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('divyanshjindal2@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy email:', err);
    }
  };

  const sections = ['home', 'about', 'projects', 'skills', 'contact'];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Background Video */}
      <video
        ref={videoRef}
        className="fixed inset-0 -z-20 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        <source src={VIDEO_SRC} type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="fixed inset-0 -z-10 bg-black/60" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-white">
            <span className="text-blue-400">D</span>J
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            {sections.map(section => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className="capitalize text-gray-300 hover:text-white transition-colors"
              >
                {section}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/90 border-t border-gray-800">
            <div className="flex flex-col gap-4 p-6">
              {sections.map(section => (
                <button
                  key={section}
                  onClick={() => {
                    setActiveSection(section);
                    setIsMenuOpen(false);
                  }}
                  className="capitalize text-gray-300 hover:text-white transition-colors text-lg"
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative z-10">
        <div className="text-center px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white">
              {heroTypewriter.text}
            </span>
            <span className="typewriter-cursor"></span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            Creative developer passionate about building beautiful digital experiences.
            Currently exploring the intersection of code and creativity.
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="#contact"
              className="px-8 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors"
            >
              Get In Touch
            </a>
            <a
              href="/images/mascot.svg"
              download="divyansh-mascot.svg"
              className="px-8 py-4 border border-gray-600 text-gray-300 rounded-full font-semibold hover:bg-gray-900 transition-colors"
            >
              Download Mascot
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-white">{aboutTypewriter.text}</span>
            <span className="typewriter-cursor"></span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="aspect-square rounded-full overflow-hidden bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🎓</div>
                <p className="text-gray-300">Class 8 Student</p>
                <p className="text-gray-500">Swaminarayan School, Nagpur</p>
              </div>
            </div>
            <div>
              <p className="text-gray-300 leading-relaxed mb-6">
                Hi, I'm Divyansh! I'm a passionate young developer who believes that code is
                a medium for creative expression. I spend my time building projects that blend
                aesthetics with functionality.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                When I'm not coding, you'll find me exploring new technologies, creating
                digital art, or learning about the stories behind successful products.
              </p>
              <div className="flex gap-4">
                <a
                  href="mailto:divyanshjindal2@gmail.com"
                  className="px-6 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Mail size={18} />
                  Email Me
                </a>
                <button
                  onClick={copyEmail}
                  className="px-6 py-3 border border-gray-600 text-gray-300 rounded-full font-semibold hover:bg-gray-900 transition-colors flex items-center gap-2"
                >
                  {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
                  {copied ? 'Copied!' : 'Copy Email'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-white">Projects</span>
            <span className="typewriter-cursor"></span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectItem
              title="Portfolio Website"
              description="A cinematic portfolio showcasing creative development skills with mouse-controlled video scrubbing."
              tech={['React', 'TypeScript', 'Vite', 'Tailwind CSS']}
              demo="https://divyanshjindal.runs-on.dev"
            />
            <ProjectItem
              title="AI Chat Assistant"
              description="An intelligent chat interface with streaming responses and tool integration capabilities."
              tech={['React', 'TypeScript', 'Vercel AI SDK']}
              demo="https://ai-chat.divyanshjindal.runs-on.dev"
            />
            <ProjectItem
              title="Motion Graphics Gallery"
              description="Interactive showcase of digital art and animations created with modern web tools."
              tech={['Three.js', 'GSAP', 'WebGL', 'React']}
              demo="https://gallery.divyanshjindal.runs-on.dev"
            />
            <ProjectItem
              title="Creative Code Snippets"
              description="A collection of reusable React components and design patterns for modern web development."
              tech={['React', 'TypeScript', 'Tailwind CSS']}
              code="https://github.com/divyanshjindal/creative-code"
            />
            <ProjectItem
              title="Digital Art Portfolio"
              description="Showcasing AI-generated and hand-crafted digital illustrations and designs."
              tech={['p5.js', 'Canvas', 'WebGL']}
              demo="https://art.divyanshjindal.runs-on.dev"
            />
            <ProjectItem
              title="Web Tools Suite"
              description="A collection of productivity tools built with vanilla JavaScript and modern APIs."
              tech={['Vanilla JS', 'Web Components', 'LocalStorage']}
              demo="https://tools.divyanshjindal.runs-on.dev"
            />
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-white">Skills</span>
            <span className="typewriter-cursor"></span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-blue-400">Programming</h3>
              <div className="grid grid-cols-2 gap-4">
                {['JavaScript', 'TypeScript', 'React', 'Node.js', 'HTML/CSS', 'Vite'].map(skill => (
                  <div key={skill} className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
                    <span className="text-gray-400">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-6 text-purple-400">Tools & Design</h3>
              <div className="grid grid-cols-2 gap-4">
                {['Figma', 'VS Code', 'Git', 'Tailwind CSS', 'WebGL', 'Three.js'].map(skill => (
                  <div key={skill} className="bg-gray-900/50 p-4 rounded-lg border border-gray-800">
                    <span className="text-gray-400">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            <span className="text-white">Contact</span>
            <span className="typewriter-cursor"></span>
          </h2>
          <div className="bg-gray-900/50 rounded-2xl p-8 border border-gray-800 max-w-2xl mx-auto">
            <p className="text-gray-400 mb-8">Let's create something amazing together!</p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
              <a
                href="mailto:divyanshjindal2@gmail.com"
                className="flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors"
              >
                <Mail size={20} />
                divyanshjindal2@gmail.com
              </a>
              <button
                onClick={copyEmail}
                className="flex items-center gap-3 px-6 py-4 border border-gray-600 text-gray-300 rounded-full font-semibold hover:bg-gray-900 transition-colors"
              >
                {copied ? <Check size={20} className="text-green-400" /> : <Copy size={20} />}
                {copied ? 'Copied!' : 'Copy Email'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 text-center text-gray-500 relative z-10">
        <p className="mb-4">© {new Date().getFullYear()} Divyansh Jindal. All rights reserved.</p>
        <div className="flex gap-6 justify-center text-gray-400">
          <a href="https://github.com/divyanshjindal" className="hover:text-white transition-colors">GitHub</a>
          <a href="https://linkedin.com/in/divyanshjindal" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}