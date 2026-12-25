import { serviceData } from '@/assets/assets'
import React, { useState } from 'react'
import { motion } from 'motion/react'

const Services = () => {
  const [active, setActive] = useState(null) // row at the middle of the screen

  return (
  <section id="services" className="px-[8%] py-24 scroll-mt-20">
    <h2 className="text-sm mb-6">What I do</h2>
    <ul className="max-w-3xl ml-auto space-y-3">
      {serviceData.map(({ title, description, link }, i) => (
        <motion.li
          key={title}
          initial={{ opacity: 0, x: i % 2 ? -60 : 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            onViewportEnter={() => setActive(i)}
            onViewportLeave={() => setActive((a) => (a === i ? null : a))}
            viewport={{ margin: '-45% 0px -45% 0px' }}
          >
          <a
            href={link || '#contact'}
            className={`service-card glass grid sm:grid-cols-2 gap-2 items-center rounded-2xl p-6 transition-colors ${active === i ? 'is-active' : ''}`}
          >
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-sm">{description}</p>
          </a>
          </motion.div>
        </motion.li>
      ))}
    </ul>
  </section>
  )
}

export default Services
