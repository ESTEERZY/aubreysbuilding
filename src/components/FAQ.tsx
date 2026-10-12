import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: 'Where does Aubreys Building operate in Tasmania?',
    answer: 'Aubreys Building is based in Sheffield, Tasmania (7306), and provides licensed building and carpentry services across the North West Coast and Cradle Coast regions. Our primary service areas include Sheffield, Lake Barrington, Devonport, Latrobe, Burnie, Ulverstone, and surrounding Tasmanian communities.',
  },
  {
    question: 'What timbers are best suited for custom decks in the Tasmanian climate?',
    answer: 'We specialize in resilient Australian hardwoods including premium Jarrah and Spotted Gum, paired with precision-spaced treated pine sub-floor framing. These timbers are selected specifically to withstand Tasmania’s seasonal moisture cycles, frost, and high UV exposure while maintaining structural stability and rich visual tones.',
  },
  {
    question: 'Do I need council approval or permits for a pergola, gazebo, or deck?',
    answer: 'In Tasmania, certain low-level decks and small outbuildings under specific height and boundary thresholds may qualify as exempt development. For larger decks, roofed pergolas, gazebos, or residential living extensions, local council planning and building permits are typically required. We assess your site specifications and guide you through the compliance and engineering requirements.',
  },
  {
    question: 'How does the consultation and quote process work?',
    answer: 'We keep our process straightforward: Plan - Start - Finish. After you reach out via our contact form or direct phone (0476 119 012), Jacob reviews your requirements, site topography, and material preferences. We then conduct an on-site inspection and provide a transparent, detailed quote with realistic project timelines.',
  },
  {
    question: 'Who manages and performs the building work on site?',
    answer: 'Jacob Aubrey Ray Steers, licensed builder and master carpenter, personally manages and builds every project on site. We take pride in direct builder communication with zero middlemen, guaranteeing square, level, and plumb execution from framing to final finishes.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#0c0c0c] border-t border-white/10 relative overflow-hidden">
      {/* Inject FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 max-w-5xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-gold text-xs font-bold tracking-[0.25em] uppercase">
            <HelpCircle size={14} />
            <span>Answers &amp; Local Guidance</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Frequently Asked <span className="text-gold">Questions.</span>
          </h2>
          <p className="text-base md:text-lg text-white/60 font-medium leading-relaxed">
            Direct answers on timber selection, local building regulations, and how we deliver custom decks, pergolas, and renovations across North West Tasmania.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-white/10 rounded-[2px] bg-white/[0.02] overflow-hidden transition-colors duration-300 hover:border-gold/40"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full text-left px-6 md:px-8 py-5 md:py-6 flex justify-between items-center gap-4 transition-colors focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg md:text-xl font-bold text-white tracking-tight">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full border border-white/10 flex items-center justify-center shrink-0 text-gold transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-gold/10 border-gold/30' : 'bg-transparent'
                    }`}
                  >
                    <ChevronDown size={18} />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 md:px-8 pb-6 md:pb-8 pt-2 text-base md:text-lg text-white/75 font-sans leading-relaxed border-t border-white/5">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
