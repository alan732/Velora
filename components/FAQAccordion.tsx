"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="divide-y" style={{ borderColor: "#34352F" }}>
      {items.map((item, i) => (
        <div key={i} className="border-t" style={{ borderColor: "#34352F" }}>
          <button
            onClick={() => toggle(i)}
            className="w-full flex items-center justify-between py-5 md:py-6 text-left group transition-opacity duration-200 hover:opacity-80"
            aria-expanded={openIndex === i}
          >
            <span
              className="font-serif text-lg md:text-xl pr-4"
              style={{ color: "#F5F1E9" }}
            >
              {item.question}
            </span>
            <span
              className="flex-shrink-0 w-8 h-8 flex items-center justify-center border transition-colors duration-300"
              style={{
                borderColor: "#34352F",
                color: openIndex === i ? "#C6AC83" : "#A8A59D",
              }}
            >
              {openIndex === i ? <Minus size={14} /> : <Plus size={14} />}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {openIndex === i && (
              <motion.div
                key="content"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ overflow: "hidden" }}
              >
                <p
                  className="pb-6 font-sans text-sm md:text-base leading-relaxed max-w-2xl"
                  style={{ color: "#A8A59D" }}
                >
                  {item.answer}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
      <div className="border-t" style={{ borderColor: "#34352F" }} />
    </div>
  );
}
