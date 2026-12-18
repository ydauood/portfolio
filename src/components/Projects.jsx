import React from 'react';
import { TbArrowUpRight } from "react-icons/tb";
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { ease, rise, wipe } from '../utils/motion';

const projects = [
  {
    id: 1,
    title: "PetGuru",
    tech: "Laravel, React",
    description: "A live pet marketplace for Pakistan with vet, grooming and boarding bookings, online vet consultations, pet supplies, classifieds and provider accounts.",
    image: "/assets/petguru.png",
    link: "https://petguru.pk",
  },
  {
    id: 2,
    title: "Listiwo",
    tech: "Laravel, React",
    description: "A live UAE marketplace for booking local services, buying and selling through classifieds, shopping and finding consultations and events.",
    image: "/assets/listiwo.png",
    link: "https://listiwo.com",
  },
  {
    id: 3,
    title: "ADEX",
    description: "AI automation and digital marketing agency website covering funnels, automated workflows and data-driven campaigns.",
    image: "/assets/adex.jpg",
    link: "https://adex.live/",
  },
  {
    id: 4,
    title: "AgroScan",
    description: "AI-powered plant disease diagnosis: upload a leaf photo and get diagnostic results, treatment recommendations and prevention tips.",
    image: "/assets/agroscan.jpg",
    link: "https://agroscan.cloud/",
  },
  {
    id: 5,
    title: "MendlySpace ProCare",
    tech: "Next.js",
    description: "Website for an online psychiatric care provider in California, with services, insurance information and appointment booking.",
    image: "/assets/mendlyspace.jpg",
    link: "https://mendlyspaceprocare.com/",
  },
  {
    id: 6,
    title: "Newnan RCM Solutions",
    description: "Website for a medical billing, coding and credentialing company, with services, specialties, pricing and billing review requests.",
    image: "/assets/newnanrcm.jpg",
    link: "https://newnanrcmsolutions.com/",
  },
  {
    id: 7,
    title: "Afrotroc",
    tech: "Next.js",
    description: "Classified ads marketplace for Côte d'Ivoire with verified sellers, covering vehicles, property, electronics, jobs and more.",
    image: "/assets/afrotroc.jpg",
    link: "https://afrotroc.ci/",
  },
  {
    id: 8,
    title: "Free Edu Hub",
    description: "Free PDF learning sheets for primary education, with grade-wise worksheets, times tables, a tracing tool and brain games.",
    image: "/assets/freeeduhub.jpg",
    link: "https://freeeduhub.com/",
  },
  {
    id: 9,
    title: "AdviseCube Consulting",
    description: "E-learning platform with courses, mock exams and consultation for financial crime and risk management certifications.",
    image: "/assets/advisecube.jpg",
    link: "https://advisecubeconsulting.com/",
  },
  {
    id: 10,
    title: "Ikatrip",
    description: "Android travel app for searching and booking hotels, flights, car rentals and local events in one place.",
    image: "/assets/ikatrip.jpg",
    link: "https://play.google.com/store/apps/details?id=com.ikatrip.app",
  },
  {
    id: 11,
    title: "Dimensions",
    tech: "WordPress, Elementor",
    description: "Website for a logistics company offering specialist warehousing and delivery of sensitive technical equipment, with services, insights and quote requests.",
    image: "/assets/dimensions.jpg",
    link: "https://test7.codexlink.com/",
  },
];

const card = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease, staggerChildren: 0.12 } },
};

function ProjectCard({ project, featured }) {
  const rotateX = useSpring(0, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 150, damping: 18 });
  const lightX = useMotionValue(0);
  const lightY = useMotionValue(0);
  const light = useMotionTemplate`radial-gradient(420px circle at ${lightX}px ${lightY}px, rgba(255,255,255,0.16), transparent 70%)`;
  const maxTilt = featured ? 3 : 6;

  const handleMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    lightX.set(x);
    lightY.set(y);
    rotateY.set((x / box.width - 0.5) * 2 * maxTilt);
    rotateX.set((0.5 - y / box.height) * 2 * maxTilt);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      className={featured ? "lg:col-span-2" : "lg:odd:mt-20"}
      variants={card}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${project.title}`}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="group block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <motion.div
          style={{ rotateX, rotateY, transformPerspective: 1000 }}
          className={`relative overflow-hidden rounded-2xl border border-white/15 bg-[#18181B] transition-colors duration-300 group-hover:border-white/50 ${featured ? "lg:flex lg:items-center" : ""}`}
        >
          <motion.div variants={wipe} className={`overflow-hidden ${featured ? "lg:w-3/5 lg:shrink-0" : ""}`}>
            <img
              className="w-full aspect-[8/5] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              src={project.image}
              loading="lazy"
              alt={`${project.title} home page`}
            />
          </motion.div>

          <div className={`p-5 lg:p-8 ${featured ? "lg:p-12" : ""}`}>
            <motion.div variants={rise} className="flex items-center justify-between">
              <span
                className="font-extrabold text-4xl lg:text-6xl text-transparent transition-colors duration-500 group-hover:text-white"
                style={{ WebkitTextStroke: "1px white" }}
              >
                {String(project.id).padStart(2, "0")}
              </span>
              <span className="grid place-items-center w-11 h-11 rounded-full border border-white/40 text-white transition-all duration-300 group-hover:bg-white group-hover:text-black group-hover:rotate-45">
                <TbArrowUpRight size={22} />
              </span>
            </motion.div>

            <motion.h3 variants={rise} className={`font-bold text-white mt-4 text-xl ${featured ? "lg:text-4xl" : "lg:text-2xl"}`}>
              {project.title}
            </motion.h3>

            <motion.p variants={rise} className="font-light text-sm/6 lg:text-base text-[#A1A1AA] mt-3">
              {project.description}
            </motion.p>

            {project.tech && (
              <motion.ul variants={rise} className="flex flex-wrap gap-2 mt-5">
                {project.tech.split(", ").map((tech) => (
                  <li key={tech} className="text-xs text-white border border-white/25 rounded-full px-3 py-1">{tech}</li>
                ))}
              </motion.ul>
            )}
          </div>

          <motion.div
            aria-hidden="true"
            style={{ background: light }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </motion.div>
      </a>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <div className="bg-black px-5 lg:px-28 py-8 my-8 lg:py-16 lg:my-16" id="projects">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.15 }}
      >
        <motion.h2 variants={rise} className="text-2xl lg:text-4xl text-center text-white">
          My <span className="font-extrabold">Projects</span>
        </motion.h2>
        <motion.div
          variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.8, ease } } }}
          className="h-[2px] w-24 bg-white mx-auto mt-4"
        />
      </motion.div>

      <div className="grid lg:grid-cols-2 items-start gap-8 lg:gap-10 mt-8 lg:mt-16 pb-3 lg:pb-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} featured={index === 0} />
        ))}
      </div>
    </div>
  );
}
