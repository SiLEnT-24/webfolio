import Image from 'next/image'
import { assets } from '@/assets/assets'
import React, { useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import './theme.css'

const roles = ['AI Engineer', 'Backend Developer', 'Problem Solver']
const stats = [['3+', 'AI projects built'], ['2', 'LLM APIs integrated']]

const rise = (delay, still) => ({
  initial: { opacity: 0, y: still ? 0 : 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: still ? 0.01 : 0.7, delay: still ? 0 : delay },
})

const Header = () => {
  // The portrait moves at a different speed while scrolling
  const { scrollY } = useScroll()
  const still = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)
  const [characterCount, setCharacterCount] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const photoY = useTransform(scrollY, [0, 700], [0, still ? 0 : 60])

  useEffect(() => {
    if (still) return

    const role = roles[roleIndex]
    const complete = characterCount === role.length
    const delay = complete && !deleting ? 1200 : deleting ? 45 : 85
    const timer = setTimeout(() => {
      if (complete && !deleting) {
        setDeleting(true)
      } else if (deleting && characterCount === 0) {
        setDeleting(false)
        setRoleIndex((current) => (current + 1) % roles.length)
      } else {
        setCharacterCount((current) => current + (deleting ? -1 : 1))
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [characterCount, deleting, roleIndex, still])

  return (
  <header className="relative min-h-screen flex flex-col items-center pt-24 px-4 overflow-hidden text-center">
    <motion.div style={{ y: photoY }} className="relative -mt-4 sm:-mt-10 w-64 sm:w-96">
      <motion.div {...rise(0.3, still)}>
        <motion.div
          animate={still ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Image src={assets.profile_img} alt="Alok Kumar" className="portrait w-full h-auto" priority />
        </motion.div>
        <dl className="absolute bottom-2 inset-x-0 z-20 flex justify-center divide-x divide-current">
          {stats.map(([value, label]) => (
            <div key={label} className="px-5">
              <dt className="display !text-2xl">{value}</dt>
              <dd className="text-xs">{label}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
    </motion.div>

    <motion.div {...rise(0.5, still)} className="my-8 w-full max-w-4xl">
      <p className="mx-auto max-w-xl">Hi, I’m Alok Kumar, A B.Tech CSE student building AI-powered web applications using Python, Django, HTML, Bootstrap, and JavaScript.</p>
      <p
        aria-label="AI Engineer, Backend Developer, Problem Solver"
        className="display mt-4 min-h-[1.05em] whitespace-nowrap"
        style={{ fontSize: 'clamp(1.8rem, 9vw, 5.5rem)', color: 'var(--accent-foreground, var(--ink))' }}
      >
        <span aria-hidden="true">{still ? roles[0] : roles[roleIndex].slice(0, characterCount)}</span>
        <motion.span
          aria-hidden="true"
          animate={still ? undefined : { opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
          className="ml-1 inline-block font-normal"
        >
          |
        </motion.span>
      </p>
      <div className="flex flex-wrap justify-center gap-3 mt-5">
        <motion.a href="#work" whileHover={still ? undefined : { y: -3, scale: 1.03 }} whileTap={still ? undefined : { scale: 0.97 }} className="primary-button px-8 py-3 rounded-full">View my work</motion.a>
        <motion.a href="/RESUME.pdf" download whileHover={still ? undefined : { y: -3, scale: 1.03 }} whileTap={still ? undefined : { scale: 0.97 }} className="glass px-8 py-3 rounded-full">Download resume</motion.a>
      </div>
    </motion.div>

    <motion.a
      href="#about"
      aria-label="Scroll to about section"
      animate={still ? undefined : { y: [0, 7, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={still ? undefined : { scale: 1.08 }}
      className="glass absolute left-6 bottom-24 hidden md:flex w-12 h-12 rounded-full items-center justify-center"
    >
      ↓
    </motion.a>
  </header>
  )
}

export default Header
