import React from "react";
import { motion } from "framer-motion";

const sections = [
  {
    id: 1,
    title: "Support Cancer Warriors",
    text: "Donate, volunteer, or spread awareness to support those fighting cancer.",
    img: "https://images.unsplash.com/photo-1674574124340-c00cc2dae99c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    title: "Raise Awareness",
    text: "Sharing knowledge about early detection and treatment can save lives.",
    img: "https://images.unsplash.com/photo-1674574124976-a56d9052c2f8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    title: "Join the Community",
    text: "Connect with others who are fighting or supporting loved ones with cancer.",
    img: "https://plus.unsplash.com/premium_photo-1722945689852-0bcf3669b894?q=80&w=1126&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const ExtraSection = () => {
  return (
    <div className="max-w-6xl mx-auto mt-16 space-y-20">
      {sections.map((section, index) => (
        <motion.div
          key={section.id}
          className={`flex flex-col md:flex-row items-center gap-6 md:gap-12 ${
            index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
          }`}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
         
          <motion.img
            src={section.img}
            alt={section.title}
            className="w-full md:w-1/2 rounded-2xl object-cover shadow-lg"
            initial={{ x: index % 2 === 0 ? -100 : 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2 }}
          />

         
          <motion.div
            className="w-full md:w-1/2 bg-white p-6 rounded-2xl shadow-lg"
            initial={{ x: index % 2 === 0 ? 100 : -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.2 }}
          >
            <h3 className="text-2xl font-bold mb-3">{section.title}</h3>
            <p className="text-gray-700">{section.text}</p>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

export default ExtraSection;
