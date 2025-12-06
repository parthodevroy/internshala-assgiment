import React, { useState } from "react";
import Swal from "sweetalert2";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();

    
    Swal.fire({
      title: "Message Sent!",
      text: "Thank you for contacting us. We will get back to you soon.",
      icon: "success",
      confirmButtonText: "OK",
    });

    
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="bg-white p-10">
      <h2 className="text-2xl font-bold mb-5 text-center">Contact Us</h2>
      <form
        className="max-w-md mx-auto space-y-4"
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="w-full p-3 border rounded"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full p-3 border rounded"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Message"
          className="w-full p-3 border rounded"
          value={formData.message}
          onChange={handleChange}
          required
        ></textarea>
        <button type="submit" className="bg-blue-500 text-white px-6 py-2 rounded">
          Send
        </button>
      </form>
    </section>
  );
};

export default Contact;
