"use client";


import SectionHeading from './section-heading'
import { motion } from 'framer-motion'

import { useSectionInView } from '@/lib/hooks';




export default function About() {
  const { ref} = useSectionInView('About');






  return (

    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28 text-[color:var(--muted)]"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "tween", duration: 0.5, delay: 0.2 }}
      id="about"
    >
      {/*Every section needs to get added to the page file we can use Section Heading for each section as a shortcut*/} 
      <SectionHeading>About Me</SectionHeading>
      <p className="mb-3">
        I am <span className="font-medium">9 years old</span> and a{" "}
        <span className="font-medium">4th grader</span> in the{" "}
        <span className="font-medium">Gifted and Talented program at P.S. 121</span>{" "}
        in New York City. I love to code and learn how{" "}
        <span className="font-medium">Artificial Intelligence (AI)</span> works.
      </p>
      <p className="mb-3">
        I am good at <span className="font-medium">coding in Python and Swift</span>,{" "}
        <span className="font-medium">understanding Artificial Intelligence</span>,{" "}
        <span className="font-medium">reading above my grade level</span>, and{" "}
        <span className="font-medium">speaking English and Bangla</span>.
      </p>
      <p className="mb-3">
        At school, my favorite subject is <span className="font-medium">Math</span>,
        and my reading level is <span className="font-medium">O (6th grade level)</span>.
        I am in the <span className="font-medium">Chess Club</span> and take an{" "}
        <span className="font-medium">AI and coding class at Codingal</span>.
      </p>
      <p>
        My dream goal is to become a{" "}
        <span className="font-medium">software or computer engineer</span> and build
        technology that helps everyone.
      </p>
    </motion.section>
  )
}
