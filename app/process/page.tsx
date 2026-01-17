'use client';

import { motion } from 'framer-motion';
import Accordion from '../components/Accordion';

const steps = [
    {
        number: "01",
        title: "Understand your goal",
        description: "First, I discuss your business needs and what you want to achieve online."
    },
    {
        number: "02",
        title: "Plan & strategy",
        description: "I create a simple plan for website, ads, and automation."
    },
    {
        number: "03",
        title: "Build & design",
        description: "I develop the website or set up ads using WordPress, AI tools, and n8n."
    },
    {
        number: "04",
        title: "Test & launch",
        description: "I test everything to ensure it works correctly and then launch."
    },
    {
        number: "05",
        title: "Support & growth",
        description: "After launch, I provide support and help you improve results over time."
    }
];

const faqs = [
    {
        question: "Do you offer custom packages?",
        answer: "Yes, I understand that every business is unique. I can tailor my services to fit your specific needs and budget."
    },
    {
        question: "How long does a project take?",
        answer: "Timeline depends on the project scope. A simple website might take 1-2 weeks, while complex automation setups could take longer."
    },
    {
        question: "What tools do you use?",
        answer: "I primarily use WordPress for websites, Python & n8n for automation, and Meta/Google Ads for marketing."
    },
    {
        question: "Do you provide maintenance?",
        answer: "Absolutely. I offer ongoing support to ensure your systems keep running smoothly."
    }
];

export default function Process() {
    return (
        <main className="min-h-screen pt-24 pb-12 relative overflow-x-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-black -z-20" />

            <div className="max-w-4xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-20 text-center"
                >
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        How I Work
                    </h1>
                    <p className="text-xl text-white/60 max-w-2xl mx-auto">
                        A simple, transparent process to bring your digital vision to life.
                    </p>
                </motion.div>

                {/* Process Steps */}
                <div className="space-y-12 mb-32 relative">
                    {/* Connecting Line (Optional visual) */}
                    <div className="absolute left-4 md:left-[27px] top-4 bottom-4 w-0.5 bg-gradient-to-b from-blue-500/20 to-purple-500/0 -z-10 hidden md:block" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: index * 0.1 }}
                            className="flex flex-col md:flex-row gap-6 md:gap-12 items-start"
                        >
                            <div className="flex-shrink-0 w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white font-mono text-xl z-10 backdrop-blur-sm">
                                {step.number}
                            </div>
                            <div className="pt-2">
                                <h2 className="text-2xl font-semibold text-white mb-2">{step.title}</h2>
                                <p className="text-white/70 leading-relaxed text-lg">{step.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Dark Professional FAQ Section */}
            <section className="bg-[#0a0a0a] py-20 border-t border-white/5">
                <div className="max-w-3xl mx-auto px-4">
                    <motion.h2
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-3xl font-bold text-white mb-12 text-center"
                    >
                        Frequently Asked Questions
                    </motion.h2>

                    <div className="bg-white/5 rounded-2xl p-8 backdrop-blur-sm border border-white/10 shadow-2xl">
                        {faqs.map((faq) => (
                            <Accordion key={faq.question} question={faq.question} answer={faq.answer} />
                        ))}
                    </div>

                    <div className="mt-12 text-center">
                        <p className="text-white/50 mb-4">Still have questions?</p>
                        <a
                            href="https://wa.me/916388971912"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-white hover:text-blue-400 transition-colors border-b border-transparent hover:border-blue-400 pb-0.5"
                        >
                            Chat on WhatsApp
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}
