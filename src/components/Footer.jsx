import { motion } from 'framer-motion';
import { ArrowUp, Globe2, Send, Code2, BrainCircuit, TerminalSquare } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const socialLinks = [
  { label: 'GitHub', href: portfolioData.socialLinks.github, Icon: Globe2 },
  { label: 'LinkedIn', href: portfolioData.socialLinks.linkedin, Icon: Send },
  { label: 'Codeforces', href: portfolioData.socialLinks.codeforces, Icon: Code2 },
  { label: 'LeetCode', href: portfolioData.socialLinks.leetcode, Icon: BrainCircuit },
  { label: 'CodeChef', href: portfolioData.socialLinks.codechef, Icon: TerminalSquare },
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 bg-white/80 px-4 py-8 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">{portfolioData.personal.name}</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Built with React and Tailwind CSS</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {socialLinks.map(({ label, href, Icon }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${label}`} className="rounded-full border border-slate-200 bg-slate-50 p-2 text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              <Icon size={16} />
            </a>
          ))}
          <button type="button" onClick={scrollToTop} className="rounded-full border border-slate-200 bg-slate-50 p-2 text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200" aria-label="Back to top">
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
      <div className="mx-auto mt-6 max-w-7xl border-t border-slate-200 pt-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        © <span>{new Date().getFullYear()}</span> {portfolioData.personal.name}. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
