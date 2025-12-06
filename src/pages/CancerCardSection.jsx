import React from "react";
import { motion } from "framer-motion";

const cards = [
  {
    id: 1,
    title: "Early Detection",
    text: "Regular check-ups and screenings help detect cancer early, increasing survival chances.",
    img: "https://plus.unsplash.com/premium_photo-1663036791216-f1380e076c56?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    title: "Healthy Diet",
    text: "Eat balanced foods rich in fruits, vegetables, and whole grains to reduce cancer risk.",
    img: "https://cdn.pixabay.com/photo/2016/03/05/19/02/salad-1238246_1280.jpg",
  },
  {
    id: 3,
    title: "Physical Activity",
    text: "Exercise regularly to maintain healthy weight and improve immunity.",
    img: "https://media.istockphoto.com/id/1455018915/photo/old-men-friends-playing-with-ball-at-park.jpg?s=2048x2048&w=is&k=20&c=1roKFqdv7nOotLHRSErz8oK3V5bzmZ_wJHvIUEDgmDE=",
  },
  {
    id: 4,
    title: "Avoid Harmful Habits",
    text: "Quit smoking, limit alcohol, and avoid harmful substances to prevent cancer.",
    img: "https://images.unsplash.com/photo-1512067053627-3cb65e51a128?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const CancerCardsSection = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center mb-10">
        How to Fight Against Cancer
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <img
              src={card.img}
              alt={card.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-bold mb-2">{card.title}</h3>
              <p className="text-gray-700 text-sm">{card.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CancerCardsSection;
