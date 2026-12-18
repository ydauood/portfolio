import React from 'react';
import { motion } from 'framer-motion';
import { FaAward, FaTrophy } from 'react-icons/fa6';
import { ease, rise, stagger, wipe } from '../utils/motion';

const education = [
  { title: "BS in Software Engineering", place: "University of Mianwali", period: "11/2021 – 06/2025" },
  { title: "Intermediate (FSc Pre-Engineering)", place: "Govt. Post Graduate College, Mianwali", period: "08/2019 – 07/2021" },
];

const achievements = [
  { Icon: FaAward, title: "Top Performer Award 2025", place: "Backendz Pvt Solution Limited" },
  { Icon: FaTrophy, title: "6th Place, Hackathon Coding Competition", place: "Namal University (2024)" },
];

export default function About() {
  return (
    <div className="px-5 lg:px-28 flex justify-between items-center gap-10 flex-col lg:flex-row" id="about">
      <motion.div
        className="w-full lg:w-1/2"
        variants={stagger(0.25)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="group relative w-full max-w-xs lg:max-w-md mx-auto">
          <motion.div
            aria-hidden="true"
            className="absolute inset-0"
            variants={{
              hidden: { opacity: 0, x: 0, y: 0 },
              visible: { opacity: 1, x: 14, y: 14, transition: { duration: 0.7, delay: 0.5, ease } },
            }}
          >
            <div className="w-full h-full rounded-2xl bg-black transition-transform duration-300 ease-out group-hover:-translate-x-3.5 group-hover:-translate-y-3.5" />
          </motion.div>

          <motion.div variants={wipe} className="relative overflow-hidden rounded-2xl border-2 border-black bg-white">
            <img
              className="w-full transition-transform duration-700 ease-out group-hover:scale-105"
              src="/assets/dauood-yaseen.jpg"
              alt="Dauood Yaseen"
            />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="w-full lg:w-1/2"
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.h2 variants={rise} className="lg:text-4xl text-2xl">
          About <span className="font-extrabold">Me</span>
        </motion.h2>

        <motion.p variants={rise} className="text-[#71717A] text-sm/6 lg:text-base mt-5 lg:mt-8">
          I&apos;m a full-stack developer based in Rawalpindi, Pakistan. I build SaaS web applications, live marketplace platforms and client websites with C#, ASP.NET Core, React, Angular, PHP and Laravel.
        </motion.p>

        <motion.p variants={rise} className="text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-5">
          I bring hands-on Quality Assurance (QA) skills to every release: writing test cases, running functional, regression and API tests, and reporting and fixing bugs.
        </motion.p>

        <motion.h3 variants={rise} className="font-bold text-lg lg:text-xl mt-6 lg:mt-8">Education</motion.h3>
        <div className="relative mt-4 pl-7">
          <motion.div
            aria-hidden="true"
            className="absolute left-[5px] top-2 bottom-2 w-[2px] bg-black origin-top"
            variants={{ hidden: { scaleY: 0 }, visible: { scaleY: 1, transition: { duration: 0.8, ease } } }}
          />
          <ul className="space-y-5">
            {education.map(({ title, place, period }) => (
              <motion.li key={title} variants={rise} className="group relative">
                <span aria-hidden="true" className="absolute -left-7 top-1.5 w-3 h-3 rounded-full border-2 border-black bg-white transition-colors duration-300 group-hover:bg-black" />
                <p className="font-semibold text-sm lg:text-base">{title}</p>
                <p className="text-[#71717A] text-sm mt-1">{place} | {period}</p>
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.h3 variants={rise} className="font-bold text-lg lg:text-xl mt-6 lg:mt-8">Achievements</motion.h3>
        <ul className="grid sm:grid-cols-2 gap-4 mt-4">
          {achievements.map(({ Icon, title, place }) => (
            <motion.li key={title} variants={rise}>
              <div className="group h-full border-2 border-black rounded-xl p-4 transition-all duration-300 hover:bg-black hover:text-white hover:-translate-y-1">
                <Icon size={22} aria-hidden="true" className="transition-transform duration-300 group-hover:scale-125" />
                <p className="font-semibold text-sm mt-3">{title}</p>
                <p className="text-[#71717A] group-hover:text-[#D4D4D8] text-sm mt-1 transition-colors duration-300">{place}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
