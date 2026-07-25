import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Mail, Phone, MapPin, Globe2, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Name is required.';
    if (!formData.email.trim()) nextErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Please enter a valid email address.';
    if (!formData.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (!formData.message.trim()) nextErrors.message = 'Message is required.';
    else if (formData.message.trim().length < 20) nextErrors.message = 'Message should be at least 20 characters long.';
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSuccessMessage('');
      return;
    }

    setIsSubmitting(true);
    setSuccessMessage('');
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessMessage('Thanks for reaching out! Your message has been prepared locally. You can connect through email or the provided socials.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 700);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error('Failed to copy email', error);
    }
  };

  return (
    <section id="contact" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-400">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Let’s build something useful together.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">
            I’m currently open to software engineering internships, entry-level roles, collaborations, and opportunities to build useful software.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-sm shadow-slate-200/60 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Contact details</h3>
            <div className="mt-6 space-y-4">
              <a href={`mailto:${portfolioData.personal.email}`} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200">
                <Mail size={18} />
                <span>{portfolioData.personal.email}</span>
              </a>
              <a href={`tel:${portfolioData.personal.phone}`} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200">
                <Phone size={18} />
                <span>{portfolioData.personal.phone}</span>
              </a>
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-slate-700 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-200">
                <MapPin size={18} />
                <span>{portfolioData.personal.location}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={portfolioData.socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="Visit GitHub profile" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200">
                <Globe2 size={16} /> GitHub
              </a>
              <a href={portfolioData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Visit LinkedIn profile" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:-translate-y-0.5 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200">
                <Send size={16} /> LinkedIn
              </a>
            </div>

            <button type="button" onClick={copyEmail} className="mt-8 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-sm font-semibold text-cyan-700 transition hover:-translate-y-0.5 dark:border-cyan-900/50 dark:bg-cyan-950/50 dark:text-cyan-300" aria-label="Copy email address">
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Email copied' : 'Copy email'}
            </button>
          </motion.div>

          <motion.form initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} onSubmit={handleSubmit} className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-sm shadow-slate-200/60 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Name</label>
                <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-cyan-900" />
                {errors.name ? <p className="mt-2 text-sm text-red-500">{errors.name}</p> : null}
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-cyan-900" />
                {errors.email ? <p className="mt-2 text-sm text-red-500">{errors.email}</p> : null}
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="subject" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Subject</label>
              <input id="subject" name="subject" type="text" value={formData.subject} onChange={handleChange} className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-cyan-900" />
              {errors.subject ? <p className="mt-2 text-sm text-red-500">{errors.subject}</p> : null}
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
              <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:ring-cyan-900" />
              {errors.message ? <p className="mt-2 text-sm text-red-500">{errors.message}</p> : null}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="submit" disabled={isSubmitting} className="rounded-full bg-gradient-to-r from-cyan-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70">
                {isSubmitting ? 'Sending...' : 'Send message'}
              </button>
              <p className="text-sm text-slate-600 dark:text-slate-300">This form validates locally and uses a placeholder flow until a mailing service is configured.</p>
            </div>
            {successMessage ? <p className="mt-4 text-sm font-medium text-emerald-600 dark:text-emerald-400">{successMessage}</p> : null}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
