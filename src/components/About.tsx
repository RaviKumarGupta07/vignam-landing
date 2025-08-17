"use client";

import Image from "next/image";
import {
  FaAtom,
  FaFlask,
  FaBrain,
  FaCalculator,
  FaMagic,
  FaBookOpen,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div
      id="About"
      className="flex flex-col md:flex-row min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 text-gray-900 p-8 md:p-16 gap-12"
    >
      {/* Left Side */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="md:w-2/5 flex flex-col gap-6"
      >
        <h1 className="text-6xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          ABOUT
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed">
          <span className="font-semibold text-indigo-600">Vignam</span>{" "}
          revolutionizes education by bringing concepts to life through{" "}
          <span className="font-semibold">3D visualization</span>. Our
          AI-powered platform lets anyone create stunning interactive content in
          seconds — no technical expertise required.
        </p>
        <div className="w-full h-96 relative rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="/assets/about2.png"
            alt="Vignam 3D Education Platform"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/40 to-transparent"></div>
        </div>
      </motion.div>

      {/* Right Side */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        viewport={{ once: true }}
        className="md:w-3/5 flex flex-col gap-8"
      >
        <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
          OUR PLATFORM
        </h2>

        <ul className="grid sm:grid-cols-2 gap-4">
          {[
            { icon: <FaAtom className="text-indigo-500 text-2xl" />, text: "Physics Simulations" },
            { icon: <FaFlask className="text-pink-500 text-2xl" />, text: "Chemistry Labs" },
            { icon: <FaBrain className="text-green-500 text-2xl" />, text: "Biology Models" },
            { icon: <FaCalculator className="text-orange-500 text-2xl" />, text: "Math Visualizations" },
            { icon: <FaMagic className="text-purple-500 text-2xl" />, text: "AI-Powered Content Creation" },
            { icon: <FaBookOpen className="text-blue-500 text-2xl" />, text: "Institution Management" },
          ].map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 * i }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-gray-700 text-lg bg-white/80 backdrop-blur-md shadow-md rounded-xl px-4 py-3 hover:scale-105 transition-transform duration-300"
            >
              {item.icon} {item.text}
            </motion.li>
          ))}
        </ul>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-4"
        >
          <p className="font-semibold text-gray-800 text-lg">
            ✨ Vibhanshu, Founder & CEO at{" "}
            <span className="text-indigo-600">Vignam</span>
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-gray-700 text-lg leading-relaxed mt-2"
        >
          {"Vignam's platform makes "}
          <span className="font-semibold">3D content creation accessible</span>{" "}
          {"to everyone. Whether you're a student, teacher, or institution, our "}
          tools help visualize difficult concepts through{" "}
          <span className="text-purple-600 font-medium">
            interactive simulations
          </span>{" "}
          that work on any device. From molecular structures to mechanical
          systems, we make learning engaging and effective.
        </motion.p>
      </motion.div>
    </div>
  );
}
