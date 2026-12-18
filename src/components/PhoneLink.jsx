import React, { useState } from "react";
import { motion } from "framer-motion";

// Also copies the number: tel: does nothing on computers with no calling app
export default function PhoneLink({ children, className, ...props }) {
  const [copied, setCopied] = useState(false);

  const copyNumber = async () => {
    try {
      await navigator.clipboard.writeText("+923328553909");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the tel: link still runs
    }
  };

  return (
    <motion.a {...props} href="tel:+923328553909" target={undefined} onClick={copyNumber} className={`relative ${className}`}>
      {children}
      <span role="status" className="absolute bottom-full left-0 mb-2 whitespace-nowrap text-xs font-medium">
        {copied && <span className="bg-black text-white rounded px-2 py-1">Number copied</span>}
      </span>
    </motion.a>
  );
}
