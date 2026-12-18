import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { FaJava } from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";
import {
  SiAngular, SiBlazor, SiBootstrap, SiDotnet, SiExpress, SiJavascript, SiLaravel, SiMongodb, SiMysql, SiNodedotjs,
  SiPhp, SiPostgresql, SiPostman, SiReact, SiShopify, SiSqlite, SiTypescript, SiWordpress,
} from "react-icons/si";
import { ease, rise, stagger } from "../utils/motion";

const pop = {
  hidden: { opacity: 0, y: 30, scale: 0.8 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 220, damping: 16 } },
};

const skillGroups = [
  { title: "Also", items: ["SQL", "HTML", "CSS", "NgRx", "RESTful APIs"] },
  {
    title: "QA & Testing",
    items: ["Manual Testing", "Test Case Design", "Functional Testing", "Regression Testing", "API Testing", "Cross-Browser & Responsive Testing", "Bug Reporting & Tracking"],
  },
  { title: "Concepts", items: ["Object-Oriented Programming (OOP)", "Data Structures", "Role-Based Access Control (RBAC)"] },
];

const slideIn = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease, delayChildren: 0.2, staggerChildren: 0.1 } },
};

export default function Skills() {
  const [skills] = useState([
    { id: 1, name: "C#", icon: <TbBrandCSharp size={50} /> },
    { id: 2, name: "ASP.NET Core", icon: <SiDotnet size={50} /> },
    { id: 3, name: "React", icon: <SiReact size={50} /> },
    { id: 4, name: "Angular", icon: <SiAngular size={50} /> },
    { id: 5, name: "Laravel", icon: <SiLaravel size={50} /> },
    { id: 6, name: "JavaScript", icon: <SiJavascript size={50} /> },
    { id: 7, name: "TypeScript", icon: <SiTypescript size={50} /> },
    { id: 8, name: "PHP", icon: <SiPhp size={50} /> },
    { id: 9, name: "Java", icon: <FaJava size={50} /> },
    { id: 10, name: "Node.js", icon: <SiNodedotjs size={50} /> },
    { id: 11, name: "Express.js", icon: <SiExpress size={50} /> },
    { id: 12, name: "Blazor", icon: <SiBlazor size={50} /> },
    { id: 13, name: "Bootstrap", icon: <SiBootstrap size={50} /> },
    { id: 14, name: "PostgreSQL", icon: <SiPostgresql size={50} /> },
    { id: 15, name: "MySQL", icon: <SiMysql size={50} /> },
    { id: 16, name: "SQLite", icon: <SiSqlite size={50} /> },
    { id: 17, name: "MongoDB", icon: <SiMongodb size={50} /> },
    { id: 18, name: "Postman", icon: <SiPostman size={50} /> },
    { id: 19, name: "WordPress", icon: <SiWordpress size={50} /> },
    { id: 20, name: "Shopify", icon: <SiShopify size={50} /> },
  ]);

  const [experiences] = useState([
    {
      id: 1,
      company: "Backendz Pvt Solution Limited",
      role: "Full-Stack Developer",
      location: "Islamabad (On-site, Full-time)",
      period: "09/2025 – Present",
      points: [
        "Develop a SaaS web application with ASP.NET Core on the back end and React and Angular on the front end",
        "Built CPL Mod, a visitor management system that logs when engineers enter and leave a factory site",
        "Built CPL Sales, an order management system that tracks sold products and compares estimated incoming stock against actual arrivals using histogram charts",
        "Test new features before release (functional and regression testing) and fix the defects found",
      ],
    },
    {
      id: 2,
      company: "CodexLink Pvt Solution Limited",
      role: "Full-Stack Developer",
      location: "Islamabad (Remote, Part-time)",
      period: "10/2025 – Present",
      points: [
        "Built PetGuru (petguru.pk) with Laravel and React: a live pet marketplace for Pakistan",
        "Built Listiwo (listiwo.com) with Laravel and React: a live UAE marketplace for local services, classifieds and shopping",
        "Contribute to a SaaS web application (ASP.NET Core, React, Angular), integrating the front end with REST APIs",
      ],
    },
    {
      id: 3,
      company: "Newnan RCM",
      role: "PHP Laravel Developer",
      location: "Remote",
      period: "03/2025 – 06/2025",
      points: [
        "Developed Laravel admin dashboard modules for managing the organisation's data, with create, read, update, delete (CRUD) and search features",
        "Integrated third-party APIs to import data into a dashboard that handles up to 50,000 records at once",
        "Optimised slow backend workflows, improving the performance of existing features",
      ],
    },
    {
      id: 4,
      company: "Self-employed",
      role: "Freelance WordPress & Web Developer",
      location: "Remote",
      period: "09/2024 – Present",
      points: [
        "Built responsive WordPress and Shopify websites for clients including GCH Services, Newnan RCM, Maxtacit, Dune Desert Tourism (desertsafariqtr.com) and Elixpro (elixpro.store), each tested across browsers and devices",
      ],
    },
  ]);

  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 0.7", "end 0.7"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  return (
    <div className="mt-3 lg:mt-16" id="skills">
      <div className="px-5 lg:px-28">
        <motion.div variants={stagger(0.15)} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={rise} className="text-2xl lg:text-4xl text-center">
            My <span className="font-extrabold">Skills</span>
          </motion.h2>
          <motion.div
            aria-hidden="true"
            variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.8, ease } } }}
            className="h-[2px] w-24 bg-black mx-auto mt-4"
          />
        </motion.div>

        {/* Skill Cards */}
        <motion.ul
          className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 lg:gap-6 mt-8 lg:mt-16"
          variants={stagger(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {skills.map((skill) => (
            <motion.li key={skill.id} variants={pop}>
              <div className="group relative h-28 lg:h-40 overflow-hidden rounded-xl border-2 border-black bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[6px_6px_0_0_#A1A1AA]">
                <span aria-hidden="true" className="absolute inset-0 bg-black origin-bottom scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100" />
                <div className="relative h-full flex flex-col items-center justify-center gap-2 lg:gap-4 px-2 transition-colors duration-300 group-hover:text-white">
                  <span aria-hidden="true" className="[&>svg]:w-8 [&>svg]:h-8 lg:[&>svg]:w-12 lg:[&>svg]:h-12 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    {skill.icon}
                  </span>
                  <p className="text-center font-bold text-xs lg:text-base">{skill.name}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          className="grid lg:grid-cols-3 gap-4 lg:gap-6 mt-8 lg:mt-12"
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skillGroups.map(({ title, items }) => (
            <motion.div key={title} variants={rise}>
              <div className="h-full rounded-xl border-2 border-black p-5 lg:p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#000]">
                <h3 className="font-bold text-lg lg:text-xl">{title}</h3>
                <motion.ul variants={stagger(0.06, 0.2)} className="flex flex-wrap gap-2 mt-4">
                  {items.map((item) => (
                    <motion.li key={item} variants={pop}>
                      <span className="block text-xs lg:text-sm border border-black rounded-full px-3 py-1 transition-colors duration-200 hover:bg-black hover:text-white">{item}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Experience Section */}
      <div className="bg-black w-full my-8 py-8 lg:my-16 lg:py-16">
        <motion.div variants={stagger(0.15)} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.h2 variants={rise} className="text-2xl lg:text-4xl text-center text-white">
            My <span className="font-extrabold">Experience</span>
          </motion.h2>
          <motion.div
            aria-hidden="true"
            variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.8, ease } } }}
            className="h-[2px] w-24 bg-white mx-auto mt-4"
          />
        </motion.div>

        <div className="px-5 lg:px-28 mt-8 lg:mt-16">
          <div ref={timelineRef} className="relative">
            {/* Timeline line: grey track, filled white by scrolling */}
            <div aria-hidden="true" className="absolute top-0 bottom-0 left-[7px] lg:left-[227px] w-[2px] bg-white/20">
              <motion.div className="w-full h-full bg-white origin-top" style={{ scaleY: lineScale }} />
            </div>

            <ol className="space-y-8 lg:space-y-12">
              {experiences.map((exp) => {
                const current = exp.period.endsWith("Present");
                return (
                  <motion.li
                    key={exp.id}
                    className="group relative pl-9 lg:pl-0 lg:grid lg:grid-cols-[200px_1fr] lg:gap-x-[72px]"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                  >
                    <motion.span
                      aria-hidden="true"
                      variants={{
                        hidden: { scale: 0 },
                        visible: { scale: 1, transition: { type: "spring", stiffness: 260, damping: 14 } },
                      }}
                      className="absolute left-0 lg:left-[220px] top-1 lg:top-7 w-4 h-4"
                    >
                      {current && <span className="absolute inset-0 rounded-full bg-white motion-safe:animate-ping opacity-60" />}
                      <span className={`absolute inset-0 rounded-full border-2 border-white transition-colors duration-300 group-hover:bg-white ${current ? "bg-white" : "bg-black"}`} />
                    </motion.span>

                    <motion.div variants={rise} className="mb-3 lg:mb-0 lg:pt-6 lg:text-right">
                      <p className="text-white font-semibold text-sm lg:text-base">{exp.period}</p>
                      <p className="text-[#A1A1AA] text-sm mt-1">{exp.location}</p>
                    </motion.div>

                    <motion.div variants={slideIn}>
                      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#18181B] p-5 lg:p-8 transition-all duration-300 group-hover:border-white/50 lg:group-hover:translate-x-2">
                        <span aria-hidden="true" className="absolute left-0 top-0 h-full w-1 bg-white origin-top scale-y-0 transition-transform duration-500 group-hover:scale-y-100" />
                        <motion.h3 variants={rise} className="font-bold text-white text-lg lg:text-2xl">{exp.role}</motion.h3>
                        <motion.p variants={rise} className="text-[#D4D4D8] font-medium text-sm lg:text-base mt-1">{exp.company}</motion.p>
                        <ul className="mt-5 space-y-3 text-[#A1A1AA] text-sm/6 lg:text-base font-light">
                          {exp.points.map((point) => (
                            <motion.li key={point} variants={rise} className="relative pl-5">
                              <span aria-hidden="true" className="absolute left-0 top-2.5 w-2 h-[2px] bg-white" />
                              {point}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>

      </div>
    </div>
  );
}
