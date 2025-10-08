import React from "react";
import { Mail, Phone, ExternalLink, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

export default function AnjaliPortfolio() {

  const projects = [
    {
      title: "Diableese",
      desc: "Boosted organic visibility by 200% through technical audits, structured data implementation, and on-page SEO optimizations.",
      tags: ["Technical SEO", "On-Page SEO", "Structured Data"],
      link: "https://diablesserum.co.uk/",
    },
    {
      title: "Where Parents Talk",
      desc: "Increased website visibility and organic traffic by building high-quality backlinks and optimizing content strategy.",
      tags: ["Backlink Building", "Content SEO", "Organic Growth"],
      link: "https://whereparentstalk.com/",
    },
    {
      title: "AA Cab Services",
      desc: "Helped the service business dominate local searches through GMB optimization, review management, and local SEO strategies.",
      tags: ["Local SEO", "GMB Optimization", "Review Funnels"],
      link: "https://aacabservices.com/",
    },
  ];

  const skills = [
    "Technical SEO",
    "On‑Page Optimization",
    "Off-Page SEO",
    "Keyword Research",
    "Site Audits",
    "GA4 / Search Console",
    "Local SEO",
    "Content Strategy",
    "Backlink Analysis",
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 antialiased p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-gray-200 pb-6">
          <div>
            <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              Anjali Sharma
            </h1>
            <p className="mt-1 text-lg text-gray-600">
              SEO Specialist | Strategy • Optimization • Growth
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-4 text-sm">
              <a href="mailto:anjalisha419@gmail.com" className="inline-flex items-center gap-2 hover:text-indigo-600">
                <Mail size={16} /> anjalisha419@gmail.com 
              </a>
              <a href="tel:+918595789517" className="inline-flex items-center gap-2 hover:text-indigo-600">
                <Phone size={16} /> +91 8595789517 
              </a>
              <a href="https://www.linkedin.com/in/anjali-sharma-a17971283" className="inline-flex items-center gap-2 hover:text-indigo-600">
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </div>

          <nav className="flex gap-3">
            <a href="#work" className="px-4 py-2 bg-white shadow rounded-lg text-sm hover:bg-indigo-50 transition">Work</a>
            <a href="#services" className="px-4 py-2 bg-white shadow rounded-lg text-sm hover:bg-indigo-50 transition">Services</a>
            <a href="#contact" className="px-4 py-2 bg-white shadow rounded-lg text-sm hover:bg-indigo-50 transition">Contact</a>
          </nav>
        </header>

        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-10 bg-white rounded-3xl shadow-2xl p-8 md:p-12"
        >
          <div className="md:flex md:items-center md:justify-between gap-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Hello, I’m Anjali 👋</h2>
              <p className="mt-4 text-gray-700 max-w-xl leading-relaxed">
                I help startups and brands grow their organic reach through strategic SEO, keyword optimization, and content strategies.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="/Anjali_Sharma_Resume.pdf" className="px-5 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-lg hover:opacity-90 transition">
                  Download Resume
                </a>
                <a href="#contact" className="px-5 py-3 bg-white border border-indigo-500 text-indigo-600 rounded-xl shadow hover:bg-indigo-50 transition">
                  Hire Me
                </a>
              </div>
            </div>

            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.6 }}>
              <div className="w-48 h-48 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-5xl font-bold shadow-2xl">
                AS
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Services & Skills */}
        <section id="services" className="mt-12 grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-2xl">
            <h3 className="text-xl font-semibold text-gray-900">Services</h3>
            <ul className="mt-4 space-y-3 text-gray-700 leading-relaxed">
              <li>✅ Complete SEO Audits & Implementation</li>
              <li>✅ Local SEO Optimization & GMB Setup</li>
              <li>✅ Keyword & Competitor Research</li>
              <li>✅ On Page SEO, Technical SEO, and Off Page SEO</li>
              <li>✅ Analytics, Reporting & Strategy Building</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-2xl">
            <h3 className="text-xl font-semibold text-gray-900">Skills</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="work" className="mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Highlighted Projects</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((p) => (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-transform hover:-translate-y-2"
              >
                <h4 className="font-semibold text-lg text-gray-900">{p.title}</h4>
                <p className="mt-2 text-gray-700 text-sm">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 bg-indigo-50 text-indigo-700 rounded-full">{t}</span>
                  ))}
                </div>
                <a href={p.link} target="_blank" className="inline-flex items-center gap-1 text-indigo-600 text-sm mt-3 hover:underline">
                  View Details <ExternalLink size={14} />
                </a>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16 bg-white p-8 rounded-3xl shadow-2xl">
          <h3 className="text-2xl font-bold text-gray-900">Let’s Work Together</h3>
          <p className="mt-2 text-gray-700">Have a project or want to improve your website’s organic growth? Drop a message!</p>

          <form className="mt-6 space-y-4 max-w-lg" onSubmit={(e) => e.preventDefault()}>
            <input className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-indigo-500" placeholder="Your Name" />
            <input className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-indigo-500" placeholder="Your Email" />
            <textarea className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-indigo-500" rows={4} placeholder="Your Message" />
            <button className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl shadow-lg hover:opacity-90 transition">
              Send Message
            </button>
          </form>
        </section>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Anjali Sharma | Built with ❤ using React & Tailwind CSS
        </footer>
      </div>
    </div>
  );
}
