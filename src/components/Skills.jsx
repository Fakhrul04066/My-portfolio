import { motion } from 'framer-motion';
import { Code2, Database, Smartphone, Wrench, BrainCircuit } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const skillGroups = [
  {
    title: 'Programming languages',
    icon: Code2,
    items: portfolioData.skills.programming,
  },
  {
    title: 'Web and backend',
    icon: Wrench,
    items: portfolioData.skills.webAndBackend,
  },
  {
    title: 'Mobile development',
    icon: Smartphone,
    items: portfolioData.skills.mobile,
  },
  {
    title: 'Database',
    icon: Database,
    items: portfolioData.skills.database,
  },
  {
    title: 'Tools',
    icon: Wrench,
    items: portfolioData.skills.tools,
  },
  {
    title: 'Core knowledge',
    icon: BrainCircuit,
    items: portfolioData.skills.coreKnowledge,
  },
];

const Skills = () => {
  return (
    <section id="skills" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400">Technical Skills</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            A practical toolkit across web, mobile, backend, and problem solving.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.05 }} className="rounded-[2rem] border border-slate-200 bg-white/80 p-6 shadow-sm shadow-slate-200/50 backdrop-blur transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-600/20 text-cyan-600 dark:text-cyan-300">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{group.title}</h3>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
