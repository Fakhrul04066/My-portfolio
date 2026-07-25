import { motion } from 'framer-motion';
import { FolderGit2, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Projects = () => {
  return (
    <section id="projects" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400">Projects</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Selected work reflecting my growing software engineering practice.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {portfolioData.projects.map((project, index) => (
            <motion.article key={project.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.06 }} className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white/80 shadow-sm shadow-slate-200/60 backdrop-blur transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-none">
              <div className={`h-36 bg-gradient-to-br ${project.accent}`} />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{project.title}</h3>
                  <div className="rounded-full border border-slate-200 bg-slate-50/80 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                    {project.technologies[0]}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.repositoryUrl && project.repositoryUrl.startsWith('REPLACE') ? (
                    <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-slate-300 px-3 py-2 text-sm font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
                      <FolderGit2 size={16} /> Placeholder repository
                    </span>
                  ) : (
                    <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={`View repository for ${project.title}`} className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                      <FolderGit2 size={16} /> Repository
                    </a>
                  )}

                  {project.liveUrl && !project.liveUrl.startsWith('REPLACE') ? (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open live demo for ${project.title}`} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-600 to-indigo-600 px-3 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5">
                      <ExternalLink size={16} /> Live demo
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
