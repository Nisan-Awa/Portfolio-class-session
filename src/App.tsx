import React from 'react';
import { motion } from 'motion/react';
import { Code2, Cpu, Layout, Server, Database, Smartphone, ArrowRight, Github, Linkedin, Mail, Download, ExternalLink } from 'lucide-react';
import { StarryBackground } from './components/StarryBackground';
import { MagneticButton } from './components/MagneticButton';

export default function App() {
  const projects = [
    {
      title: "NisanApp",
      desc: "A comprehensive task management ecosystem.",
      color: "from-cyan-500 to-blue-500",
      shadow: "group-hover:shadow-[0_0_40px_rgba(0,229,255,0.3)]",
      img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "Nisan Express",
      desc: "A full-scale, high-performance e-commerce platform.",
      color: "from-neon-500 to-green-500",
      shadow: "group-hover:shadow-[0_0_40px_rgba(0,255,136,0.3)]",
      img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "Rams Alert",
      desc: "An innovative estate management application.",
      color: "from-purple-500 to-pink-500",
      shadow: "group-hover:shadow-[0_0_40px_rgba(168,85,247,0.3)]",
      img: "https://images.unsplash.com/photo-1558036117-15d82a90b9b1?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "CeresVera",
      desc: "Award-winning Interswitch Pan-African Discovery Series hackathon project (Business Lead & Dev).",
      color: "from-amber-400 to-orange-500",
      shadow: "group-hover:shadow-[0_0_40px_rgba(251,191,36,0.3)]",
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  return (
    <div className="bg-obsidian min-h-screen text-white selection:bg-cyan-500/30">
      <div className="noise-bg"></div>
      <StarryBackground />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 mix-blend-difference">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="font-display font-bold text-2xl tracking-tighter">Nisan.</div>
          <div className="hidden md:flex gap-8 text-sm font-mono tracking-widest uppercase">
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#works" className="hover:text-cyan-400 transition-colors">Works</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 z-10 pt-20">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-8 relative inline-block"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-white/10 glass p-2 mx-auto">
               <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500&auto=format&fit=crop" alt="Nisan" className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-neon-500 text-black text-xs font-bold px-3 py-1 rounded-full border-2 border-obsidian">
              OPEN TO WORK
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] mb-6"
          >
            Hi, I'm Nisan.<br/>
            I engineer <span className="text-gradient">scalable apps</span><br/>
            & seamless digital experiences.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 font-light"
          >
            Full-Stack App Developer & Electrical/Electronics Engineer.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <MagneticButton className="px-8 py-4 bg-white text-black font-bold text-lg hover:bg-cyan-400 transition-colors duration-300 flex items-center gap-2 mx-auto">
              Let's Build <ArrowRight size={20} />
            </MagneticButton>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 px-6 z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="md:col-span-5"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-neon-500/20 blur-3xl rounded-full"></div>
                <div className="glass-card p-2 rounded-3xl relative z-10 aspect-[4/5] overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?q=80&w=1000&auto=format&fit=crop" alt="Engineering" className="w-full h-full object-cover rounded-2xl opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" />
                  <div className="absolute bottom-6 left-6 right-6 glass p-4 rounded-xl border border-white/10 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <Cpu className="text-cyan-400 w-8 h-8" />
                      <div>
                        <div className="text-sm font-mono text-gray-400">CURRENT STATUS</div>
                        <div className="font-bold">500L EEE Student</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="md:col-span-7"
            >
              <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">The Engineer's Edge</h2>
              <div className="space-y-6 text-gray-300 text-lg md:text-xl font-light leading-relaxed">
                <p>
                  As a 500-level Electrical/Electronics Engineering student, my approach to software goes beyond the surface. I don't just write code; <span className="text-white font-medium">I architect systems.</span>
                </p>
                <p>
                  Understanding the pipeline from hardware logic gates all the way up to distributed cloud infrastructure gives me a unique vantage point. It allows me to build full-stack applications that are not only visually stunning but fundamentally optimized, secure, and infinitely scalable.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technical Arsenal */}
      <section id="skills" className="relative py-32 px-6 z-10 bg-black/40 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-16 text-center tracking-tighter"
          >
            Technical Arsenal
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[220px]">
            {/* Full Stack */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-card rounded-3xl p-8 md:col-span-2 md:row-span-2 flex flex-col justify-between group hover:border-cyan-500/50 transition-colors duration-500"
            >
              <div>
                <Smartphone className="w-12 h-12 text-cyan-400 mb-6 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="text-3xl font-bold mb-3">Full-Stack App Dev</h3>
                <p className="text-gray-400 text-lg">End-to-end mobile and web application development using modern frameworks.</p>
              </div>
              <div className="flex gap-3 flex-wrap mt-6">
                <span className="px-4 py-2 rounded-full glass text-sm font-mono border-cyan-500/20 text-cyan-100">Flutter</span>
                <span className="px-4 py-2 rounded-full glass text-sm font-mono border-cyan-500/20 text-cyan-100">React Native</span>
                <span className="px-4 py-2 rounded-full glass text-sm font-mono border-cyan-500/20 text-cyan-100">Next.js</span>
              </div>
            </motion.div>

            {/* Backend */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card rounded-3xl p-8 md:col-span-2 lg:col-span-1 flex flex-col justify-between group hover:border-neon-500/50 transition-colors duration-500"
            >
              <Server className="w-10 h-10 text-neon-400 mb-4 group-hover:scale-110 transition-transform duration-500" />
              <div>
                <h3 className="text-xl font-bold mb-2">Backend</h3>
                <p className="text-gray-400 text-sm">Robust APIs & Microservices.</p>
              </div>
              <div className="flex gap-2 flex-wrap mt-4">
                <span className="px-3 py-1 rounded-full glass text-xs font-mono border-neon-500/20 text-neon-100">Node.js</span>
                <span className="px-3 py-1 rounded-full glass text-xs font-mono border-neon-500/20 text-neon-100">Python</span>
              </div>
            </motion.div>

            {/* Database */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-3xl p-8 md:col-span-1 flex flex-col justify-between group hover:border-purple-500/50 transition-colors duration-500"
            >
              <Database className="w-10 h-10 text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-500" />
              <div>
                <h3 className="text-xl font-bold mb-2">Database</h3>
                <p className="text-gray-400 text-sm">Scalable data architecture.</p>
              </div>
              <div className="flex gap-2 flex-wrap mt-4">
                <span className="px-3 py-1 rounded-full glass text-xs font-mono border-purple-500/20 text-purple-100">PostgreSQL</span>
                <span className="px-3 py-1 rounded-full glass text-xs font-mono border-purple-500/20 text-purple-100">MongoDB</span>
              </div>
            </motion.div>

            {/* Frontend */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass-card rounded-3xl p-8 md:col-span-2 lg:col-span-2 flex flex-col justify-between group hover:border-pink-500/50 transition-colors duration-500"
            >
              <div className="flex justify-between items-start">
                <Layout className="w-10 h-10 text-pink-400 mb-4 group-hover:scale-110 transition-transform duration-500" />
                <Code2 className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Frontend & UI/UX</h3>
                <p className="text-gray-400 text-sm">Pixel-perfect, accessible, and animated interfaces.</p>
              </div>
              <div className="flex gap-2 flex-wrap mt-4">
                <span className="px-3 py-1 rounded-full glass text-xs font-mono border-pink-500/20 text-pink-100">React</span>
                <span className="px-3 py-1 rounded-full glass text-xs font-mono border-pink-500/20 text-pink-100">Tailwind</span>
                <span className="px-3 py-1 rounded-full glass text-xs font-mono border-pink-500/20 text-pink-100">Figma</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Selected Works */}
      <section id="works" className="relative py-32 px-6 z-10">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-16 tracking-tighter"
          >
            Selected Works
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`group relative glass-card rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 ${project.shadow}`}
              >
                <div className="aspect-[4/3] overflow-hidden relative p-8 bg-gradient-to-br from-white/5 to-transparent flex items-center justify-center">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="w-full h-full object-cover rounded-xl transform group-hover:scale-105 group-hover:-translate-y-2 transition-all duration-700 shadow-2xl"
                  />
                </div>
                <div className="p-8 relative z-20 bg-gradient-to-t from-[#050505] via-[#050505] to-transparent -mt-20 pt-24">
                  <div className={`w-12 h-1 rounded-full bg-gradient-to-r ${project.color} mb-4`}></div>
                  <div className="flex justify-between items-end">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                      <p className="text-gray-400 text-sm pr-4">{project.desc}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors duration-300 shrink-0">
                      <ExternalLink size={18} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Internships */}
      <section className="relative py-32 px-6 z-10 bg-black/40 border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-20 text-center tracking-tighter"
          >
            Experience
          </motion.h2>

          <div className="relative border-l border-white/10 ml-4 md:ml-0 md:pl-0">
            {/* Timeline Item 1 */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-16 relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-5 items-start">
                <div className="md:col-span-2 md:text-right md:pr-12 mb-2 md:mb-0 pt-1">
                  <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase">Technical Intern</span>
                  <h3 className="text-2xl font-bold mt-1">Transmission Company of Nigeria (TCN)</h3>
                </div>
                <div className="absolute left-[-5px] md:left-1/2 md:-ml-[5px] top-3 md:top-3 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_15px_#00e5ff]"></div>
                <div className="md:col-span-3 md:pl-12 md:border-l md:border-white/10 py-1">
                  <p className="text-gray-400 text-base leading-relaxed">
                    Gained hands-on experience with real-world power infrastructure, understanding the physical layers that power digital systems. Analyzed and maintained critical transmission components.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Timeline Item 2 */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-5 items-start">
                <div className="md:col-span-2 md:text-right md:pr-12 mb-2 md:mb-0 pt-1">
                  <span className="text-neon-400 font-mono text-sm tracking-widest uppercase">Technical Intern</span>
                  <h3 className="text-2xl font-bold mt-1">Winrock Nigeria</h3>
                </div>
                <div className="absolute left-[-5px] md:left-1/2 md:-ml-[5px] top-3 md:top-3 w-2.5 h-2.5 rounded-full bg-neon-400 shadow-[0_0_15px_#00ff88]"></div>
                <div className="md:col-span-3 md:pl-12 md:border-l md:border-white/10 py-1">
                  <p className="text-gray-400 text-base leading-relaxed">
                    Applied engineering principles to practical challenges, bridging the gap between theoretical knowledge and industry application. Collaborated on technical projects and system optimizations.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <section id="contact" className="relative py-32 px-6 z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black mb-8 tracking-tighter"
          >
            Let's Build Something <span className="text-gradient">Extraordinary</span>
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-3xl p-8 md:p-12 text-left mb-20"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-gray-400 font-mono tracking-widest uppercase">Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-400 font-mono tracking-widest uppercase">Email</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-500 transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs text-gray-400 font-mono tracking-widest uppercase">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-cyan-500 transition-colors resize-none" placeholder="Tell me about your project..."></textarea>
              </div>
              <MagneticButton type="submit" className="w-full py-4 bg-white text-black font-bold text-lg hover:bg-cyan-400 transition-colors duration-300 mt-4">
                Send Message
              </MagneticButton>
            </form>
          </motion.div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
            <p className="text-gray-500 text-sm mb-6 md:mb-0 font-mono">© {new Date().getFullYear()} NISAN. ALL RIGHTS RESERVED.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-neon-400 transition-colors"><Mail size={20} /></a>
              <a href="#" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-mono tracking-widest ml-4 bg-white/5 px-4 py-2 rounded-full border border-white/10 hover:border-white/30">
                <Download size={16} /> RESUME
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
