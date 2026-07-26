import { motion } from 'framer-motion';
import { BookOpenText, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400">Education</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            A strong academic foundation in computer science and software engineering.
          </h2>
        </motion.div>

        <motion.article initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="mt-12 rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-lg shadow-slate-200/60 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-3 py-2 text-sm font-medium text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300">
                <GraduationCap size={16} />
                {education.degree}
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">{education.institution}</h3>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <p className="font-semibold">CGPA: {education.cgpa}</p>
              <p className="mt-1">Expected: {education.expectedGraduation}</p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                <MapPin size={18} />
                <span>{education.location}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                <BookOpenText size={18} />
                <span>Focused on practical foundations in data structures, software engineering, and databases.</span>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 dark:border-slate-800 dark:bg-slate-950/60">
              <h4 className="text-lg font-semibold text-slate-900 dark:text-white">Relevant coursework</h4>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {education.coursework.map((course) => (
                  <li key={course} className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
};

export default Education;
