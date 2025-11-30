import React from "react";
import { Mail, Phone, ExternalLink, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import LinkedinPic from "./assests/linkedinpic.png";



export default function App() {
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
    "On‑Page SEO",
    "Off-Page SEO",
     "Local SEO",
    "Keyword Research",
    "Site Audits",
    "GA4 / Search Console",
    "Backlink Analysis",
    "Google Ads Campaign Management",
    "Meta (Facebook & Instagram) Ads Management",
    "Social Media Marketing (SMM)",
    
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-700 text-gray-50 antialiased p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-gray-600 pb-6">
          <div>
          <h1 className="text-5xl md:text-6xl font-extrabold font-sans bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-400 bg-clip-text text-transparent tracking-tight">
  Arun Yadav
</h1>


            <p className="mt-2 text-lg text-gray-300">
              SEO Specialist | Strategy • Optimization • Growth
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm">
              <a href="mailto: xtranzerarun74@gmail.com" className="inline-flex items-center gap-2 hover:text-pink-400 transition">
                <Mail size={16} />  xtranzerarun74@gmail.com
              </a>
              <a href="tel:+917428664298" className="inline-flex items-center gap-2 hover:text-pink-400 transition">
                <Phone size={16} /> +917428664298
              </a>
              <a href="https://www.linkedin.com/in/arun-yadav-5180bb362/" className="inline-flex items-center gap-2 hover:text-pink-400 transition">
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </div>

          <nav className="flex gap-3 mt-4 md:mt-0">
            <a href="#work" className="px-5 py-2 bg-pink-600 hover:bg-pink-500 rounded-lg text-white font-medium transition shadow-lg">
              Work
            </a>
            <a href="#services" className="px-5 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg text-white font-medium transition shadow-lg">
              Services
            </a>
            <a href="#contact" className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-white font-medium transition shadow-lg">
              Contact
            </a>
          </nav>
        </header>

        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-10 bg-gray-900 bg-opacity-70 rounded-3xl shadow-2xl p-10 md:p-16"
        >
          <div className="md:flex md:items-center md:justify-between gap-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Hello, I’m Arun 👋
              </h2>
              <p className="mt-4 text-gray-200 max-w-xl text-lg leading-relaxed">
                I help startups and brands skyrocket their organic reach through strategic SEO, keyword optimization, and smart content strategies.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <a 
  href={`${process.env.PUBLIC_URL}/Arun_Kumar.pdf`} 
  download
  className="px-6 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white rounded-2xl font-medium shadow-xl hover:scale-105 transition transform">
  Download Resume
</a>

                <a href="#contact" className="px-6 py-3 bg-gray-100 text-gray-900 rounded-2xl font-medium shadow-xl hover:bg-gray-200 transition">
                  Hire Me
                </a>
              </div>
            </div>

            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.6 }}>
  <img 
  src={LinkedinPic} 
  alt="Arun Yadav" 
  className="w-48 h-48 rounded-full object-cover shadow-2xl"
/>

</motion.div>

          </div>
        </motion.section>

        {/* Services & Skills */}
        <section id="services" className="mt-14 grid md:grid-cols-2 gap-10">
          <div className="bg-gray-800 p-8 rounded-3xl shadow-2xl">
            <h3 className="text-2xl font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-3 text-gray-300 text-lg leading-relaxed">
              <li>✅ Website & SEO Audit</li>
              <li>✅ Local SEO Optimization & GMB Setup</li>
              <li>✅ Keyword & Competitor Research</li>
              <li>✅ On Page SEO, Technical SEO, and Off Page SEO</li>
              <li>✅ Analytics, Reporting & Strategy Building</li>
              <li>✅Social Media Marketing (SMM)</li>
              <li>✅Google & Meta Ads Management</li>
              
            </ul>
          </div>

          <div className="bg-gray-800 p-8 rounded-3xl shadow-2xl">
            <h3 className="text-2xl font-semibold text-white mb-4">Skills</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((s) => (
                <span key={s} className="px-4 py-2 rounded-full bg-pink-600 text-white font-medium text-sm shadow">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="work" className="mt-16">
          <h3 className="text-3xl font-bold text-white mb-8">Highlighted Projects</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((p) => (
              <motion.article
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gray-800 p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-transform hover:-translate-y-2"
              >
                <h4 className="font-semibold text-xl text-white">{p.title}</h4>
                <p className="mt-3 text-gray-300 text-sm">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs px-2 py-1 bg-pink-500 bg-opacity-30 text-white rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-pink-400 text-sm mt-3 hover:underline"
                >
                  View Details <ExternalLink size={14} />
                </a>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-20 bg-gray-900 p-10 rounded-3xl shadow-2xl">
          <h3 className="text-3xl font-bold text-white">Let’s Work Together</h3>
          <p className="mt-3 text-gray-300 text-lg">
            Have a project or want to improve your website’s organic growth? Drop a message!
          </p>

          <form
  action="https://formsubmit.co/xtranzerarun74@gmail.com"
  method="POST"
  className="mt-6 space-y-4 max-w-lg"
>
  <input
    type="text"
    name="name"
    placeholder="Your Name"
    className="w-full border border-gray-700 rounded-lg p-3 text-gray-100 bg-gray-800 placeholder-gray-400"
    required
  />
  
  <input
    type="email"
    name="email"
    placeholder="Your Email"
    className="w-full border border-gray-700 rounded-lg p-3 text-gray-100 bg-gray-800 placeholder-gray-400"
    required
  />
  
  <textarea
    name="message"
    rows={4}
    placeholder="Your Message"
    className="w-full border border-gray-700 rounded-lg p-3 text-gray-100 bg-gray-800 placeholder-gray-400"
    required
  />
  
   {/* Hidden input to redirect after submission */}
  <input type="hidden" name="_next" value="https://Anjali-419.github.io/anjali-portfolio/thank-you.html" />
  
  <button type="submit"className="px-6 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white rounded-2xl font-medium shadow-xl hover:scale-105 transition transform"
  >
    Send Message
  </button>
</form>

        </section>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Arun Yadav
        </footer>
      </div>
    </div>
  );
}
