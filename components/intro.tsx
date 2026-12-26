"use client"
//this converts the code below into a client component
//we need to do this because we are using framer motion and next/image which are client components

import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'
import { BsArrowRight } from "react-icons/bs";
import { HiDownload } from "react-icons/hi";
import { FaGithubSquare, FaFacebookSquare } from "react-icons/fa";

import { useSectionInView } from '@/lib/hooks';
import { useActiveSectionContext } from '@/context/active-section-context';

export default function Intro() {
 const {ref} = useSectionInView('Home', 0.5);
  const { setActiveSection, setTimeOfLastClick, } =
    useActiveSectionContext();


  return (
    <section
      ref={ref}
      id="home"
      className="mb-24 w-full max-w-[72rem] scroll-mt-28"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          className="hero-card chip-panel px-6 py-8 sm:px-10 sm:py-10 text-center lg:text-left"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "tween", duration: 0.5 }}
        >
          <p className="hero-eyebrow">Artificial Intelligence + Python</p>
          <motion.h1
            className="hero-title font-display mt-4 text-2xl sm:text-3xl lg:text-4xl leading-tight font-bold"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "tween", duration: 0.6, delay: 0.1 }}
          >
            I am Arham Saqeef.
          </motion.h1>
          <p className="mt-4 text-base sm:text-lg text-[color:var(--muted)]">
            I am a 9-year-old 4th grader in the Gifted and Talented program at
            P.S. 121. I love to code and learn how Artificial Intelligence (AI)
            works.
          </p>
          <p className="mt-3 text-base sm:text-lg text-[color:var(--muted)]">
            One day I want to be a software or computer engineer because I am
            very interested in how computers work. I want to help people
            understand computers, as it will be a crucial part of people&apos;s
            lives in the future.
          </p>

          <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-2 text-xs sm:text-sm">
            {[
              "Coding in Python and Swift",
              "Understanding Artificial Intelligence",
              "Reading above my grade level",
            ].map((label) => (
              <span key={label} className="chip-pill px-3 py-1">
                {label}
              </span>
            ))}
          </div>

          <motion.div
            className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 text-base font-medium"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <a
              href="#contact"
              className="group btn-primary px-7 py-3 flex items-center gap-2 outline-none focus:scale-110 hover:scale-110 active:scale-105 transition"
              onClick={() =>{
                setActiveSection("Contact");
                setTimeOfLastClick(Date.now());
              }}
            >
              Contact me
              <BsArrowRight className="opacity-70 group-hover:translate-x-1 transition" />
            </a>

            <a
              className="group btn-secondary px-7 py-3 flex items-center gap-2 outline-none focus:scale-110 hover:scale-110 active:scale-105 transition cursor-pointer"
              href="/ArhamSaqeef_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
              <HiDownload className="opacity-60 group-hover:translate-y-1 transition" />
            </a>


            <div className="flex items-center gap-3">
              <a
                className="icon-btn flex h-12 w-12 items-center justify-center text-xl focus:scale-[1.15] hover:scale-[1.15] active:scale-105 transition cursor-pointer"
                href="https://github.com/asnsigma-afk"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <FaGithubSquare />
              </a>

              <a
                className="icon-btn flex h-12 w-12 items-center justify-center text-xl focus:scale-[1.15] hover:scale-[1.15] active:scale-105 transition cursor-pointer"
                href="https://facebook.com/nilufa.ahmed"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook profile"
              >
                <FaFacebookSquare />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem]"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "tween", duration: 0.6, delay: 0.15 }}
        >
          <div className="relative z-10 rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] p-4">
            <Image
              src="/newmephoto.png"
              alt="Arham Saqeef Portrait"
              width={520}
              height={640}
              sizes="(max-width: 1024px) 90vw, 26rem"
              quality={85}
              priority={true}
              className="w-full h-auto object-contain"
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="mt-12 flex justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "tween", duration: 0.5, delay: 0.45 }}
      >
        <motion.div
          initial={{ y: -320, opacity: 0 }}
          animate={{
            y: [-320, 0, -24, 0, -16, 0, -10, 0, -5, 0],
            opacity: [0, 1, 1, 1, 1, 1, 1, 1, 1, 1],
          }}
          transition={{
            duration: 1.9,
            times: [0, 0.22, 0.32, 0.42, 0.52, 0.62, 0.72, 0.82, 0.9, 1],
            ease: "easeOut",
          }}
          className="will-change-transform"
        >
          <motion.div
            whileHover={{ scale: 1.28 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 900, damping: 20, mass: 0.45 }}
            className="will-change-transform"
          >
            <Image
              src="/twistient.png"
              alt="Twistient"
              width={320}
              height={320}
              sizes="(max-width: 640px) 224px, 320px"
              quality={80}
              className="w-56 h-56 sm:w-80 sm:h-80 object-contain"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
