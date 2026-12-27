import { workData } from '@/assets/assets'
import React from 'react'
import { motion } from 'motion/react'

const Work = () => (
  <section id="work" className="px-[8%] py-24 scroll-mt-20">
    <h4 className="text-center mb-2 text-lg font-Ovo">What I work</h4>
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
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
      {workData.map((p, i) => (
        <motion.article key={p.title} className="w-full">
        <motion.a

          href={p.link || 'https://github.com/SiLEnT-24'}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ y: 120, opacity: 0.2, scale: 0.92 }}
          whileInView={{ y: 0, opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: (i % 2) * 0.15 }}
          className="group relative block aspect-[4/2] rounded-2xl overflow-hidden"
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

