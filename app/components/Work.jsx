import { workData } from '@/assets/assets'
import React from 'react'
import { motion } from 'motion/react'

const Work = () => (
  <section id="work" className="px-[8%] py-24 scroll-mt-20">
    <h2 className="display-title relative text-center mb-12">
      {[2, 1].map((n) => (
        <motion.span
          key={n}
          aria-hidden="true"
          className="absolute right-0 top-0"
          initial={{ y: 0, opacity: 0 }}
          whileInView={{ y: `${n * -0.45}em`, opacity: 0.18 / n }}
          transition={{ duration: 0.9, delay: n * 0.15 }}
        >
          Work
        </motion.span>
      ))}
      <span className="relative">Work</span>
    </h2>
    <div className="grid md:grid-cols-2 gap-5 mb-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6 }}
        className="glass rounded-2xl p-6 sm:p-8"
      >
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)] mb-2">Frontend development</p>
        <h3 className="text-2xl font-semibold mb-2">Responsive, interactive interfaces</h3>
        <p className="text-sm text-[var(--muted)] max-w-2xl mb-5">
          I create accessible, responsive web experiences with reusable components, thoughtful layouts,
          and smooth interactions.
        </p>
        <ul aria-label="Frontend technologies" className="flex flex-wrap gap-2">
          {['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'].map((technology) => (
            <li
              key={technology}
              className="px-3 py-1.5 text-sm rounded-full bg-[var(--surface-strong)] border border-[var(--surface-border)] text-[var(--muted)]"
            >
              {technology}
            </li>
          ))}
        </ul>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="glass rounded-2xl p-6 sm:p-8"
      >
        <p className="text-xs uppercase tracking-[0.18em] text-[var(--muted)] mb-2">Backend development</p>
        <h3 className="text-2xl font-semibold mb-2">APIs, data, and AI integrations</h3>
        <p className="text-sm text-[var(--muted)] max-w-2xl mb-5">
          I build server-side features with Python and Node.js, connect applications to databases,
          and integrate APIs for practical AI-powered experiences.
        </p>
        <ul aria-label="Backend technologies" className="flex flex-wrap gap-2">
          {['Python', 'Node.js', 'Django', 'REST APIs', 'MySQL', 'MongoDB', 'LLM APIs'].map((technology) => (
            <li
              key={technology}
              className="px-3 py-1.5 text-sm rounded-full bg-[var(--surface-strong)] border border-[var(--surface-border)] text-[var(--muted)]"
            >
              {technology}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>    <div className="grid md:grid-cols-2 gap-6">
      {workData.map((p, i) => (
        <motion.article key={p.title} className={i % 2 ? 'md:mt-24' : ''}>
        <motion.a

          href={p.link || 'https://github.com/SiLEnT-24'}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ y: 120, opacity: 0.2, scale: 0.92 }}
          whileInView={{ y: 0, opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: (i % 2) * 0.15 }}
          className="group relative block aspect-[4/3] rounded-2xl overflow-hidden"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
            style={{ backgroundImage: `url(${p.bgImage})` }}
          />
          <span className="absolute left-4 bottom-4 right-4 flex items-center gap-2">
            <span className="work-pill rounded-full px-5 py-2 text-sm font-semibold truncate">{p.title}</span>
            <span aria-hidden="true" className="work-pill rounded-full w-9 h-9 shrink-0 flex items-center justify-center">↗</span>
          </span>
        </motion.a>
          <p className="mt-3 text-sm opacity-75">{p.description}</p>
        </motion.article>
      ))}
    </div>
  </section>
)

export default Work



