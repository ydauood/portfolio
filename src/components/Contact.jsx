import React from 'react';
import { motion } from 'framer-motion';
import { BiLogoGmail } from 'react-icons/bi';
import { IoMdMail } from "react-icons/io";
import { FaPhone } from "react-icons/fa6";
import { BsGithub } from "react-icons/bs";
import { TbArrowUpRight } from "react-icons/tb";
import PhoneLink from "./PhoneLink";
import { gmailUrl } from "../utils/contact";
import { ease, rise, stagger } from "../utils/motion";

const fields = [
  { name: 'name', label: 'Your name', type: 'text', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'website', label: 'Your website (If exists)', type: 'text' },
  { name: 'message', label: 'How can I help?', Field: 'textarea', required: true },
];

const details = [
  { Icon: IoMdMail, label: 'Email', value: 'dauoodyaseen@gmail.com', href: gmailUrl() },
  { Icon: FaPhone, label: 'Phone', value: '+92 332 8553909', Link: PhoneLink },
];

export default function Contact() {
  // shortcut: opens Gmail with the message filled in, switch to a form service when messages must send from the page
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `Portfolio message from ${data.get('name')}`;
    const body = `${data.get('message')}\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nWebsite: ${data.get('website') || '-'}`;
    window.open(gmailUrl(subject, body), '_blank', 'noopener');
  };

  return (
    <div className='lg:my-16 lg:px-28 my-8 px-5' id='contact'>
      <motion.div variants={stagger(0.15)} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <motion.h2 variants={rise} className='text-2xl lg:text-4xl text-center'>
          Contact <span className='font-extrabold'>Me</span>
        </motion.h2>
        <motion.div
          aria-hidden="true"
          variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.8, ease } } }}
          className="h-[2px] w-24 bg-black mx-auto mt-4"
        />
      </motion.div>

      <div className='flex justify-between items-center gap-12 lg:gap-20 mt-8 lg:mt-16 flex-col-reverse lg:flex-row'>
        <motion.div
          className='relative w-full lg:w-1/2'
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl bg-black"
            variants={{
              hidden: { opacity: 0, x: 0, y: 0 },
              visible: { opacity: 1, x: 10, y: 10, transition: { duration: 0.7, delay: 0.4, ease } },
            }}
          />

          <motion.form
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease, staggerChildren: 0.1, delayChildren: 0.2 } } }}
            onSubmit={handleSubmit}
            className='relative space-y-5 rounded-2xl border-2 border-black bg-white p-5 lg:p-8'
          >
            {fields.map(({ name, label, required, Field = 'input', ...props }) => (
              <motion.div key={name} variants={rise} className='relative'>
                <Field
                  {...props}
                  id={`contact-${name}`}
                  name={name}
                  required={required}
                  placeholder=" "
                  className={`peer block w-full rounded-lg border-2 border-black bg-white px-4 py-3.5 text-sm outline-none transition-shadow duration-300 focus:shadow-[4px_4px_0_0_#000] ${Field === 'textarea' ? 'h-32 resize-none' : ''}`}
                />
                <label
                  htmlFor={`contact-${name}`}
                  className='pointer-events-none absolute left-3 top-0 -translate-y-1/2 bg-white px-1 text-xs font-semibold text-black transition-all duration-200 peer-placeholder-shown:top-6 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:text-[#71717A] peer-focus:top-0 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-black'
                >
                  {label}{required && ' *'}
                </label>
              </motion.div>
            ))}

            <motion.div variants={rise} className='flex items-center justify-between gap-4 flex-wrap'>
              <button
                type='submit'
                className='group relative flex-1 min-w-44 overflow-hidden rounded-lg border-2 border-black bg-black px-5 py-3 font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black'
              >
                <span aria-hidden="true" className='absolute inset-0 bg-white origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100' />
                <span className='relative flex items-center justify-center gap-2 transition-colors duration-300 group-hover:text-black'>
                  Get In Touch
                  <TbArrowUpRight size={20} aria-hidden="true" className='transition-transform duration-300 group-hover:rotate-45' />
                </span>
              </button>

              <div className='flex items-center gap-x-3'>
                {[
                  { Icon: BiLogoGmail, href: gmailUrl(), label: 'Email' },
                  { Icon: FaPhone, label: 'Phone', Link: PhoneLink },
                  { Icon: BsGithub, href: 'https://github.com/ydauood', label: 'GitHub' },
                ].map(({ Icon, href, label, Link = motion.a }) => (
                  <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white p-3 rounded-lg border-2 border-black"
                    whileHover={{ scale: 1.1, backgroundColor: "#000", color: "#fff" }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon className="w-5 h-5" />
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.form>
        </motion.div>

        <motion.div
          className='w-full lg:w-1/2'
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className='font-extrabold text-3xl lg:text-5xl space-y-1 lg:space-y-3'>
            <motion.h3 variants={rise}>
              Let&apos;s <span className='text-white transition-colors duration-500 hover:text-black' style={{ WebkitTextStroke: '1px black' }}>talk</span> for
            </motion.h3>
            <motion.h3 variants={rise}>Something special</motion.h3>
          </div>

          <motion.p variants={rise} className='text-[#71717A] text-sm/6 lg:text-base mt-3 lg:mt-6'>I seek to push the limits of creativity to create high-engaging, user-friendly, and memorable interactive experiences.</motion.p>

          <ul className='mt-6 lg:mt-8 space-y-4'>
            {details.map(({ Icon, label, value, href, Link = motion.a }) => (
              <motion.li key={label} variants={rise}>
                <Link href={href} target="_blank" rel="noopener noreferrer" whileHover={{ x: 8 }} className='group block rounded-xl'>
                  <span className='relative flex items-center gap-4 overflow-hidden rounded-xl border-2 border-black bg-white p-3 lg:p-4'>
                    <span aria-hidden="true" className='absolute inset-0 bg-black origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100' />
                    <span aria-hidden="true" className='relative grid place-items-center shrink-0 w-11 h-11 rounded-lg bg-black text-white transition-colors duration-300 group-hover:bg-white group-hover:text-black'>
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className='relative min-w-0 transition-colors duration-300 group-hover:text-white'>
                      <span className='block text-xs text-[#71717A] transition-colors duration-300 group-hover:text-[#D4D4D8]'>{label}</span>
                      <span className='block font-semibold text-sm lg:text-lg break-words'>{value}</span>
                    </span>
                  </span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
