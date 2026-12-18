import React from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import { BiLogoGmail } from "react-icons/bi";
import { FaPhone } from "react-icons/fa6";
import { BsGithub } from "react-icons/bs";
import { TbBrandCSharp } from "react-icons/tb";
import { SiAngular, SiLaravel, SiReact } from "react-icons/si";
import { TypeAnimation } from "react-type-animation";
import PhoneLink from "../components/PhoneLink";
import { gmailUrl } from "../utils/contact";
import { ease, rise, stagger } from "../utils/motion";

// Negative right and bottom insets keep the wide name and letter tails from being cut off
const line = {
  hidden: { y: 40, clipPath: "inset(0% -100% 100% 0%)" },
  visible: { y: 0, clipPath: "inset(0% -100% -20% 0%)", transition: { duration: 0.8, ease } },
};

const badges = [
  { Icon: SiReact, position: "right-[2%] top-[14%]", duration: 4 },
  { Icon: TbBrandCSharp, position: "left-[16%] top-[44%]", duration: 5 },
  { Icon: SiAngular, position: "right-0 top-[58%]", duration: 4.5 },
  { Icon: SiLaravel, position: "left-[10%] bottom-[12%]", duration: 5.5 },
];

export default function Home() {
  const pointerX = useSpring(0, { stiffness: 60, damping: 15 });
  const pointerY = useSpring(0, { stiffness: 60, damping: 15 });
  const badgeX = useTransform(pointerX, (v) => v * -2);
  const badgeY = useTransform(pointerY, (v) => v * -2);

  const handleMove = (e) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    pointerX.set((e.clientX / window.innerWidth - 0.5) * 20);
    pointerY.set((e.clientY / window.innerHeight - 0.5) * 20);
  };

  return (
    <div className="mt-20" id="home" onPointerMove={handleMove}>
      <div className="flex justify-between py-10 items-center px-5 lg:px-28 lg:flex-row flex-col-reverse">

        <motion.div
          className="relative z-10 w-full lg:w-[45%]"
          variants={stagger(0.15)}
          initial="hidden"
          animate="visible"
        >
          <div className="text-2xl lg:text-5xl flex flex-col mt-8 lg:mt-0 gap-2 lg:gap-5 text-nowrap">
            <motion.h2 variants={line}>
              Hello, <TypeAnimation
                sequence={[
                  'I am Dauood Yaseen',
                  1000,
                ]}
                speed={10}
                style={{ fontWeight:600 }}
                repeat={Infinity}
              />
            </motion.h2>
            <motion.h2 variants={line}>
              <span className="font-extrabold">Fullstack</span>{" "}
              <span
                className="text-white font-extrabold transition-colors duration-500 hover:text-black"
                style={{ WebkitTextStroke: "1px black" }}
              >
                Developer
              </span>
            </motion.h2>
            <motion.h2 variants={line}>
              Based In <span className="font-extrabold">Pakistan.</span>
            </motion.h2>
          </div>

          <motion.div
            aria-hidden="true"
            className="h-[3px] w-24 bg-black mt-6 origin-left"
            variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.8, ease } } }}
          />

          <motion.p variants={rise} className="text-[#71717A] text-sm lg:text-base mt-5">
            Full-Stack Developer with 2+ years of experience building SaaS web applications, live marketplace platforms and client websites using C#, ASP.NET Core, React, Angular, PHP and Laravel, as well as WordPress and Shopify.
          </motion.p>

          <motion.div variants={stagger(0.1)} className="flex items-center gap-x-5 mt-10 lg:mt-14">
            {[
              { Icon: BiLogoGmail, href: gmailUrl(), label: "Email" },
              { Icon: FaPhone, label: "Phone", Link: PhoneLink },
              { Icon: BsGithub, href: "https://github.com/ydauood", label: "GitHub" },
            ].map(({ Icon, href, label, Link = motion.a }) => (
              <Link
                key={label}
                variants={rise}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-2 lg:p-3 rounded border-2 border-black"
                whileHover={{ scale: 1.1, backgroundColor: "#000", color: "#fff" }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon className="w-4 h-4 lg:w-5 lg:h-5" />
              </Link>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="relative lg:w-[55%] w-full"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage: "radial-gradient(#A1A1AA 1.5px, transparent 1.5px)",
              backgroundSize: "24px 24px",
              maskImage: "radial-gradient(closest-side, black, transparent)",
              WebkitMaskImage: "radial-gradient(closest-side, black, transparent)",
            }}
          />

          <motion.img
            style={{ x: pointerX, y: pointerY }}
            className="relative h-full w-full"
            src="/assets/hero-vector.svg"
            alt="Hero Vector"
          />

          <motion.div aria-hidden="true" style={{ x: badgeX, y: badgeY }} className="pointer-events-none absolute inset-0">
            {badges.map(({ Icon, position, duration }, index) => (
              <motion.div
                key={position}
                className={`absolute ${position}`}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.9 + index * 0.15 }}
              >
                <motion.div
                  className="grid place-items-center w-10 h-10 lg:w-14 lg:h-14 rounded-xl border-2 border-black bg-white shadow-[4px_4px_0_0_#000]"
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Icon className="w-5 h-5 lg:w-7 lg:h-7" />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
