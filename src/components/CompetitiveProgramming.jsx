import { motion } from 'framer-motion';
import { Code2, BrainCircuit, TerminalSquare } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const icons = {
  Codeforces: Code2,
  LeetCode: BrainCircuit,
  CodeChef: TerminalSquare,
};

const CompetitiveProgramming = () => {
  const { problemSolving } = portfolioData;

  return (
    <section id="problem-solving" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400">Problem Solving</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {problemSolving.title}
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            {problemSolving.description}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {problemSolving.platforms.map((platform, index) => {
            const Icon = icons[platform.name];
            return (
              <motion.article key={platform.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.06 }} className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-sm shadow-slate-200/60 backdrop-blur transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-600/20 text-cyan-600 dark:text-cyan-300">
                  <Icon size={20} />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">{platform.name}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{platform.description}</p>
                <a href={platform.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${platform.name} profile`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 dark:bg-slate-100 dark:text-slate-900">
                  View Profile
                </a>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-sm shadow-slate-200/60 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Topics I regularly practice</h3>
          <div className="mt-6 flex flex-wrap gap-3">
            {problemSolving.topics.map((topic) => (
              <span key={topic} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompetitiveProgramming;
