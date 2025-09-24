"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [activePage, setActivePage] = useState<"home" | "about" | "services" | "contact">("home")

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-pink-100 to-pink-200 text-gray-800 font-sans flex flex-col">
      
      {/* Navbar */}
      <header className="bg-pink-600 shadow-md fixed top-0 w-full z-10">
        <nav className="flex justify-center gap-10 p-5 text-lg font-semibold">
          {["home", "about", "services", "contact"].map((p) => (
            <button
              key={p}
              onClick={() => setActivePage(p as any)}
              className={`${
                activePage === p ? "text-white border-b-2 border-white" : "text-pink-100"
              } hover:text-white transition`}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-28 px-8">
        
        {/* Home Page */}
        {activePage === "home" && (
          <section className="max-w-5xl mx-auto text-center space-y-8">
            <h1 className="text-5xl font-extrabold text-pink-700">Abdul Rehman's Blossom</h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              A professional website designed with elegance and freshness, inspired by spring blossoms.  
              Built using Next.js 15 and Tailwind CSS for speed and beauty.
            </p>
            <img
              src="/bhatti.jpg"
              alt="Abdul Rehman"
              className="mx-auto rounded-2xl shadow-2xl w-[300px] h-[350px] object-cover border-4 border-pink-300 hover:scale-105 transition"
            />
            <p className="text-gray-600 leading-relaxed">
              Pink reflects love, care, and creativity. Abdul Rehman builds websites that connect emotionally with users while maintaining modern design principles.
            </p>
            <button className="bg-pink-600 text-white px-8 py-3 rounded-lg shadow hover:bg-pink-800 transition">
              Learn More
            </button>
          </section>
        )}

        {/* About Page */}
        {activePage === "about" && (
          <section className="max-w-4xl mx-auto space-y-6 text-center">
            <h2 className="text-4xl font-bold text-pink-700">About Abdul Rehman</h2>
            <p className="text-gray-700 leading-relaxed">
              Abdul Rehman is passionate about creating websites that are both stylish and functional.  
              His designs are inspired by nature and human emotions.
            </p>
            <p className="text-gray-700 leading-relaxed">
              This Blossom theme shows how a touch of color can completely transform digital experiences.
            </p>
          </section>
        )}

        {/* Services Page */}
        {activePage === "services" && (
          <section className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-pink-600">Creative Web Design</h3>
              <p className="mt-3 text-gray-600">Beautiful, colorful, and user-friendly websites with modern layouts.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-pink-600">Brand Identity</h3>
              <p className="mt-3 text-gray-600">Helping brands connect with audiences through elegant digital visuals.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition">
              <h3 className="text-xl font-bold text-pink-600">Digital Strategy</h3>
              <p className="mt-3 text-gray-600">Plans and strategies that grow your business online in style.</p>
            </div>
          </section>
        )}

        {/* Contact Page */}
        {activePage === "contact" && (
          <section className="max-w-3xl mx-auto space-y-6 text-center">
            <h2 className="text-4xl font-bold text-pink-700">Get in Touch</h2>
            <p className="text-gray-700">Reach out and let’s create something beautiful together!</p>
            <form className="mt-6 space-y-4">
              <input type="text" placeholder="Your Name" className="w-full p-3 border rounded"/>
              <input type="email" placeholder="Your Email" className="w-full p-3 border rounded"/>
              <textarea placeholder="Your Message" className="w-full p-3 border rounded"></textarea>
              <button className="bg-pink-600 text-white px-8 py-3 rounded-lg shadow hover:bg-pink-800 transition">
                Send Message
              </button>
            </form>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-pink-600 text-pink-100 text-center py-6 text-sm">
        © {new Date().getFullYear()} Abdul Rehman | Blossom Theme.
      </footer>
    </div>
  )
}

export default Page
