import React from 'react'

const links = [
  ['Email', 'ak0144709@gmail.com', 'mailto:ak0144709@gmail.com'],
  ['GitHub', 'SiLEnT-24', 'https://github.com/SiLEnT-24'],
  ['LinkedIn', 'Alok Kumar', 'https://www.linkedin.com/in/alok-kumar-8a6350281'],
  ['Twitter', '@Alok_2410', 'https://x.com/Alok_2410'],
]

const Footer = () => (
  <footer className="px-[8%] pt-10 pb-28">
    <ul className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {links.map(([name, handle, href]) => (
        <li key={name} className="border-t border-current pt-3">
          <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="block hover:underline">
            <span className="flex justify-between font-semibold">{name}<span aria-hidden="true">↗</span></span>
            <span className="text-xs break-all">{handle}</span>
          </a>
        </li>
      ))}
    </ul>
    <p className="text-center text-xs mt-10">© {new Date().getFullYear()} Alok Kumar</p>
  </footer>
)

export default Footer
