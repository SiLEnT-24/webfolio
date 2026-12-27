import React, { useRef } from 'react'
import { assets, toolsData, workData } from '@/assets/assets'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'motion/react'

const About = () => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  // Cards fan out as the section scrolls into view
  const left = useTransform(scrollYProgress, [0, 1], [0, -18])
  const right = useTransform(scrollYProgress, [0, 1], [0, 8])
  const shift = useTransform(scrollYProgress, [0, 1], [120, 0])
  const turns = [left, -4, right]

  return (
    <section ref={ref} id="about" className="px-[8%] py-24 scroll-mt-20 overflow-hidden">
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
                    About
                  </motion.span>
                ))}
              </h2>
      <div className="max-w-2xl ml-auto mt-24">
        <p className="text-xl leading-relaxed">
          I’m a B.Tech CSE student passionate about <span className="hl">AI/ML, full-stack development, 
          and backend engineering</span>, with a strong interest in <span className="hl">Data Structures &amp; Algorithms</span>. 
          I continuously improve my skills by building practical projects and exploring new technologies.

        </p>
        <a href="/RESUME.pdf" download className="glass inline-block rounded-full px-6 py-3 mt-6">Download my resume</a>
        <ul aria-label="Tools I use" className="flex flex-wrap gap-3 mt-8">
          {toolsData.map((tool, i) => (
            <li key={i} className="glass rounded-xl p-3">
              <Image src={tool} alt="" className="w-6" />
            </li>
          ))}
        </ul>
      </div>
      
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-2xl sm:text-3xl leading-snug max-w-lg"
        >
          
        I build <span className="hl">practical AI-powered applications</span>,
        including resume analyzers, conversational AI agents, AI phishing detectors, 
        ThreatIntel, and SmartNotes, using <span className="hl">Python, Django, Node.js, React,
        MongoDB, MySQL, and LLM APIs</span>.
        </motion.p>
        <motion.div style={{ y: shift }} className="relative h-80 sm:h-96">
          {workData.slice(0, 3).map((p, i) => (
            <motion.div
              key={p.title}
              style={{ rotate: turns[i], left: `${12 + i * 18}%`, backgroundImage: `url(${p.bgImage})` }}
              className="absolute top-8 w-2/5 h-4/5 rounded-2xl bg-cover bg-center shadow-2xl"
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About
