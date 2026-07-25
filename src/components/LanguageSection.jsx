import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const LanguageSection = () => {
  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-sm shadow-slate-200/60 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400">Languages</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">Communication and collaboration</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {portfolioData.languages.map((language) => (
              <motion.div key={language.name} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
                {language.name} — {language.level}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LanguageSection;
