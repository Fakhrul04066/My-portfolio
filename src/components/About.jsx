import { motion } from 'framer-motion';
import { GraduationCap, MapPin, CalendarRange, Sparkles, BriefcaseBusiness } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const infoCards = [
  { title: 'University', value: portfolioData.personal.university, icon: GraduationCap },
  { title: 'Current location', value: portfolioData.personal.location, icon: MapPin },
  { title: 'Expected graduation', value: portfolioData.personal.graduationYear, icon: CalendarRange },
  { title: 'Current CGPA', value: portfolioData.personal.cgpa, icon: Sparkles },
  { title: 'Availability', value: portfolioData.personal.availability, icon: BriefcaseBusiness },
];

const About = () => {
  return (
    <section id="about" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400">About Me</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Building practical software with curiosity, discipline, and a strong foundation in computer science.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            {portfolioData.personal.summary}
          </p>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            I am studying Computer Science and Engineering at CUET, enjoy solving programming problems, and I build web and mobile applications with backend support and databases. I value clean code, continuous learning, teamwork, and creating user-focused software that solves real problems.
          </p>
        </motion.div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {infoCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.article key={card.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.05 }} className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-sm shadow-slate-200/60 backdrop-blur dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-600/20 text-cyan-600 dark:text-cyan-300">
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{card.value}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
