// src/components/sections/Contact.tsx
import { useState } from "react";

export default function Contact() {
  const [result, setResult] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setResult("Sending...");

    const formData = new FormData(event.currentTarget);
    formData.append("access_key", "d13dba96-760b-454a-b629-0fc6c74f3379"); // Replace with Web3Forms API key

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("✅ Thank you! Your message has been sent.");
      event.currentTarget.reset();
    } else {
      setResult(`❌ ${data.message}`);
    }
  };

  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
        <p className="mb-6 text-gray-600">
          Ready to hire top IT talent? Let’s talk.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="name" placeholder="Your Name" required className="w-full p-2 border rounded" />
          <input type="text" name="company" placeholder="Company" required className="w-full p-2 border rounded" />
          <input type="email" name="email" placeholder="Email" required className="w-full p-2 border rounded" />
          <textarea name="message" placeholder="What roles are you hiring for?" required className="w-full p-2 border rounded" />

          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
            Send
          </button>

          <p className="text-sm text-gray-600">{result}</p>
        </form>
      </div>
    </section>
  );
}
