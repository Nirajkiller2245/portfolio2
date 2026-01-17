'use client';

import { motion } from 'framer-motion';
import OverlayText from '../components/OverlayText';

const skillsData = [
    {
        category: "Digital Marketing",
        skills: ["SEO", "Meta Ads", "Google Ads", "Content Creation"]
    },
    {
        category: "Development",
        skills: ["Python", "PHP", "HTML & CSS", "WordPress", "App Development"]
    },
    {
        category: "AI & Automation",
        skills: ["AI Tools", "AI Video Generation", "AI Automation (n8n)"]
    }
];

export default function Skills() {
    return (
        <main className="min-h-screen pt-24 pb-12 px-4 relative">
            <div className="absolute inset-0 bg-black -z-10" />

            <div className="max-w-4xl mx-auto">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-bold text-white mb-16 text-center"
                >
                    Skills & Expertise
                </motion.h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {skillsData.map((group, index) => (
                        <motion.div
                            key={group.category}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10"
                        >
                            <h2 className="text-2xl font-semibold text-white mb-6 border-b border-white/10 pb-4">
                                {group.category}
                            </h2>
                            <div className="flex flex-wrap gap-3">
                                {group.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-4 py-2 bg-white/10 text-white/90 rounded-full text-sm font-medium hover:bg-white/20 transition-colors"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <OverlayText>
                    <p className="text-white/60 text-lg">
                        Constantly learning and adapting to new technologies.
                    </p>
                </OverlayText>
            </div>
        </main>
    );
}
