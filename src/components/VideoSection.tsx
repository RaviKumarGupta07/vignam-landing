"use client";

import { motion } from "framer-motion";

export default function VideoSection() {
  return (
    <motion.section
      className="relative w-full h-screen bg-gray-100 flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Full-screen Video */}
      <iframe
        className="absolute top-0 left-0 w-full h-full object-cover"
        src="https://www.youtube.com/embed/E1czmX6bjFA?start=10&rel=0&modestbranding=1&autoplay=1&mute=1&loop=1&playlist=E1czmX6bjFA"
        title="Demo Video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </motion.section>
  );
}
