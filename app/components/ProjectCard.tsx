'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    href: string;
    imageSrc?: string;
}

export default function ProjectCard({ title, description, tags, href, imageSrc }: ProjectCardProps) {
    return (
        <Link href={href} target="_blank" rel="noopener noreferrer" className="block h-full">
            <motion.div
                whileHover={{ y: -10 }}
                className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-xl overflow-hidden hover:bg-white/10 transition-colors h-full flex flex-col group"
            >
                {/* Background Image if provided */}
                {imageSrc && (
                    <div
                        className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500 bg-cover bg-center -z-10"
                        style={{ backgroundImage: `url(${imageSrc})` }}
                    />
                )}

                {/* Gradient Overlay for logic readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 -z-10" />

                <div className="h-48 mb-6 rounded-lg bg-white/5 w-full overflow-hidden relative">
                    {imageSrc ? (
                        <div
                            className="w-full h-full bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                            style={{ backgroundImage: `url(${imageSrc})` }}
                        />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-white/10 to-transparent" />
                    )}
                </div>

                <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-blue-300 transition-colors">{title}</h3>
                <p className="text-white/70 mb-4 text-sm leading-relaxed flex-grow">
                    {description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 text-white/90 border border-white/5"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </motion.div>
        </Link>
    );
}
