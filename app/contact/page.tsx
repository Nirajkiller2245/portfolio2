'use client';

import { motion } from 'framer-motion';

export default function Contact() {
    return (
        <main className="min-h-screen pt-24 px-4 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-black -z-10" />

            <div className="max-w-3xl w-full text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-6xl font-bold text-white mb-12"
                >
                    Let's Connect
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-8"
                >
                    <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 inline-block w-full max-w-md">
                        <h2 className="text-sm font-medium text-white/50 uppercase tracking-widest mb-2">Email</h2>
                        <a
                            href="https://mail.google.com/mail/?view=cm&fs=1&to=ag9393175@gmail.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xl md:text-2xl text-white hover:text-white/80 transition-colors break-words"
                        >
                            ag9393175@gmail.com
                        </a>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto">
                        <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10">
                            <h2 className="text-sm font-medium text-white/50 uppercase tracking-widest mb-2">WhatsApp</h2>
                            <a href="https://wa.me/916388971912" className="text-lg text-white hover:text-white/80 transition-colors">
                                +91 63889 71912
                            </a>
                        </div>

                        <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10">
                            <h2 className="text-sm font-medium text-white/50 uppercase tracking-widest mb-2">Location</h2>
                            <p className="text-lg text-white">
                                Varanasi, UP <br /> (Kakarmatta) 221004
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
