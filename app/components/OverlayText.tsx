'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface OverlayTextProps {
    children: ReactNode;
    className?: string;
}

export default function OverlayText({ children, className = '' }: OverlayTextProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.5 }}
            className={`min-h-screen flex flex-col justify-center items-center text-center p-8 ${className}`}
        >
            {children}
        </motion.div>
    );
}
