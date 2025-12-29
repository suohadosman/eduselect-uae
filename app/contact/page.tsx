import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <>
  

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-100 to-green-100 min-h-[40vh] flex items-center justify-center">
        <div className="text-center px-6 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Get in{" "}
            <span className="bg-gradient-to-r from-blue-700 via-green-500 to-green-700 bg-clip-text text-transparent drop-shadow-lg">
              Touch
            </span>
          </h1>
          
          <p className="mt-4 text-gray-700 text-lg md:text-xl">
            We'd love to hear from you! Send us a message and we'll get back to you as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-green-700 mb-8 text-center">Contact Us</h2>
          <form className="space-y-6">
            <div className="flex flex-col md:flex-row gap-6">
              <input
                type="text"
                placeholder="Your Name"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
            <textarea
              placeholder="Your Message"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 outline-none h-32 resize-none"
            ></textarea>
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

   
    </>
  );
}
