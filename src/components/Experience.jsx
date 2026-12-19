import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import nseLogo from '../assets/nse.jpg'
import iiserLogo from '../assets/iiser.png'

// each experience now has an href (Google Drive links can go here)
const experiences = [
  {
    company: 'National Stock Exchange',
    logo: nseLogo,
    logoAlt: 'National Stock Exchange logo',
    logoClassName: 'h-10 w-28',
    title: 'Backend Developer',
    date: 'Dec 2025 - Present',
    location: 'Mumbai, India',
    desc: [
      'Built a Java-based automation tool that generated SQL scripts for large volumes of data, reducing processing time from several hours to under one minute.',
'Migrated REST APIs from Spring MVC to Spring Boot 3 and frontend applications from AngularJS to Angular 21 for high-volume, real-time systems.',
'Reviewed code changes for Java, Spring Boot and Angular applications, identifying issues related to correctness, maintainability and testability before deployment.',
'Architected and implemented a microservices-based system with an authentication service, gateway and backend services, using Nginx for service routing.',
'Worked with the DevSecOps and Ansible teams to set up Jenkins CI/CD pipelines and used them to automate service deployments.'
    ],
    href: 'https://www.linkedin.com/in/aashish-bathe-476a27237/' 
  },
  {
    company: 'Indian Institute of Science, Education and Research (IISER)',
    logo: iiserLogo,
    logoAlt: 'IISER Mohali logo',
    logoClassName: 'h-12 w-12',
    title: 'Project Intern',
    date: 'Jul 2024 - June 2025',
    location: 'Mohali, India',
    desc: [
      'Developed and deployed a real-time processing system in Python using YOLO and TensorFlow, achieving a processing speed of 15 frames/sec with 98% automated read accuracy.',
'Built and supported a Flask REST API backend for seamless model integration, providing well-tested endpoints to maintain reliable system uptime and performance.'
    ],
    href: 'https://drive.google.com/file/d/1Xwcy4YvXpCVfRIuuIlvl0vKBXoIXcfl_/view?usp=sharing'
  }
]

export default function Experience() {
  return (
    <section id="experience" className="py-10 scroll-mt-18">
      <h2 className="text-3xl font-semibold">Experience</h2>

      <div className="mt-6 space-y-4">
        {experiences.map((e, i) => (
          <motion.a
            key={e.company}
            href={e.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
            initial={{ x: -16, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            whileHover={{ y: -8, scale: 1.01 }}
            transition={{ delay: i * 0.06, type: 'spring', stiffness: 260 }}
            viewport={{ once: true }}
          >
            <div className="card-glass p-4 md:p-6 rounded-2xl hover-lift flex justify-between gap-4 cursor-pointer">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xl font-semibold">
                  <span>{e.company}</span>
                  <img
                    src={e.logo}
                    alt={e.logoAlt}
                    className={`${e.logoClassName} shrink-0 rounded-md bg-white p-1 object-contain`}
                  />
                </div>
                <div className="text-sm text-slate-400 mt-1">
                  {e.title} • <span className="text-xs">{e.date}</span>
                </div>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-base text-slate-300">
                  {e.desc.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <ExternalLink className="text-slate-400 w-5 h-5 shrink-0 group-hover:text-slate-200" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}