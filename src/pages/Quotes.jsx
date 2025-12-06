import React, { useState, useEffect } from "react";

const Quotes = () => {
  const [quote, setQuote] = useState({ content: "", id: 0 });

  const getQuote = async () => {
    try {
      const res = await fetch("https://api.adviceslip.com/advice");
      const data = await res.json();
      setQuote({ content: data.slip.advice, id: data.slip.id });
    } catch (err) {
      console.error("Error fetching quote:", err);
      setQuote({ content: "Error fetching quote", id: 0 });
    }
  };

  useEffect(() => {
    getQuote();
  }, []);

  return (
    <section className="bg-gray-300 p-10 text-center rounded-lg max-w-2xl mx-auto mt-10 shadow-md">
      <h2 className="text-2xl font-bold mb-5">Advice #{quote.id}</h2>
      <p className="italic text-lg mb-3">"{quote.content}"</p>
      <button
        onClick={getQuote}
        className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition"
      >
        New Advice
      </button>
    </section>
  );
};

export default Quotes;
