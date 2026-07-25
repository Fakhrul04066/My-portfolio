import { motion } from 'framer-motion';
import { ArrowRight, Download, Globe2, Send, Code2, BrainCircuit, Smartphone, TerminalSquare, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const rolePhrases = [
  'Aspiring Software Engineer',
  'CSE Student',
  'Web Developer',
  'Flutter Developer',
  'Competitive Programmer',
];

const socialIcons = {
  github: Globe2,
  linkedin: Send,
  codeforces: Code2,
  leetcode: BrainCircuit,
  codechef: TerminalSquare,
};

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.14),_transparent_40%),radial-gradient(circle_at_80%_20%,_rgba(129,140,248,0.2),_transparent_35%)]" />
      <div className="absolute inset-0 -z-10 opacity-30 [background-image:linear-gradient(rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.12)_1px,transparent_1px)] [background-size:32px_32px]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-200/70 bg-cyan-50/80 px-3 py-2 text-sm font-medium text-cyan-700 shadow-sm dark:border-cyan-900/50 dark:bg-cyan-950/50 dark:text-cyan-300">
            <Sparkles size={16} />
            Hello, I’m
          </div>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-7xl">
            {portfolioData.personal.name}
          </h1>
          <div className="mt-4 flex flex-wrap gap-3 min-h-[2.5rem] items-center text-xl font-semibold text-cyan-600 dark:text-cyan-400 sm:text-2xl">
            {rolePhrases.map((role, index) => (
              <motion.span key={role} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 * index, duration: 0.4 }} className="inline-flex rounded-full bg-cyan-100 px-3 py-1 text-sm text-cyan-700 dark:bg-cyan-900/60 dark:text-cyan-200 sm:text-base">
                {role}
              </motion.span>
            ))}
          </div>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            {portfolioData.personal.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200">
              View My Projects
              <ArrowRight size={16} />
            </a>
            <a href={portfolioData.assets.cv} download className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
              <Download size={16} />
              Download CV
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {Object.entries(portfolioData.socialLinks).map(([key, value]) => {
              const Icon = socialIcons[key];
              const label = key.charAt(0).toUpperCase() + key.slice(1);
              return (
                <a key={key} href={value} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${label} profile`} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200">
                  <Icon size={16} />
                  {label}
                </a>
              );
            })}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-4 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white/80 p-4 shadow-2xl shadow-slate-300/30 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-black/20">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-indigo-500/10" />
            <div className="relative rounded-[1.6rem] border border-slate-200/70 bg-gradient-to-br from-slate-50 to-slate-100 p-6 dark:border-slate-700 dark:from-slate-800 dark:to-slate-900">
              {portfolioData.assets.profileImage ? (
                <img src={portfolioData.assets.profileImage} alt="Profile portrait of MD Fakhrul Hasan" className="h-80 w-full rounded-[1.2rem] object-cover object-center shadow-lg" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.nextSibling.style.display = 'flex'; }} />
              ) : null}
              <div className="flex h-80 items-center justify-center rounded-[1.2rem] bg-gradient-to-br from-cyan-600 via-indigo-600 to-violet-700 text-6xl font-semibold text-white shadow-lg" style={{ display: portfolioData.assets.profileImage ? 'none' : 'flex' }}>
                FH
              </div>
              <div className="mt-6 space-y-2">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400">Available for opportunities</p>
                <p className="text-lg font-medium text-slate-700 dark:text-slate-200">Software engineering student building practical products.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
