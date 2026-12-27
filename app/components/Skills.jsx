import React from 'react'
import { motion } from 'motion/react'

const skillGroups = [
  {
    title: 'Languages',
    description: 'What I write most of my code in.',
    items: ['Python', 'HTML', 'CSS', 'JavaScript','React','C++'],
  },
  {
    title: 'Backend & Data',
    description: 'Building APIs and storing data.',
    items: ['Node.js', 'Python', 'REST APIs','Django', 'MySQL', 'MongoDB','Docker'],
  },
  {
    title: 'AI & LLMs',
    description: 'Integrating Large Language Models (LLMs) into real-world applications.',
    items: ['OpenAI API', 'Google Gemini API', 'OpenRouter', 'AbuseIPDB', 'VirusTotal','GeoLite2_db','Claude','Qwen'],
  },
  {
    title: 'Computer Science',
    description: 'Fundamentals I keep sharpening.',
    items: ['Data Structures', 'Algorithms', 'AI / ML'],
  },
]

const Skills = () => {
  return (
    <section id="skills" className="w-full px-[8%] sm:px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-lg font-Ovo">What I work with</h4>
      <h2 className="display-title relative text-center mb-12">
                {[2, 1].map((n) => (
                  <motion.span
                    key={n}
                    aria-hidden="true"
                    className="absolute right-0 top-0"
                    initial={{ y: 1, opacity: 0 }}
                    whileInView={{ y: `${n * -0.45}em`, opacity: 0.18 / n }}
                    transition={{ duration: 0.9, delay: n * 0.15 }}
                  >
                    Skills
                  </motion.span>
                ))}
              </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12 max-w-4xl mx-auto">
        {skillGroups.map(({ title, description, items }, index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass glass-hover rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-[var(--text)]">{title}</h3>
            <p className="text-sm text-[var(--muted)] mb-4">{description}</p>
            <ul className="flex flex-wrap gap-2">
              {items.map((item) => (
                <li
                  key={item}
                  className="px-4 py-1 text-sm rounded-full leading-6 bg-[var(--surface-strong)] border border-[var(--surface-border)] text-[var(--muted)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Skills
