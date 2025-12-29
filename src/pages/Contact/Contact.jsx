import { useRef } from "react"
import emailjs from "emailjs-com"

export default function Contact() {
  const formRef = useRef()

  function sendEmail(e) {
    e.preventDefault()

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        alert("Message sent successfully ✅")
        formRef.current.reset()
      })
      .catch(() => {
        alert("Something went wrong ❌")
      })
  }

  return (
    <section className="bg-black text-white">
      <div className="max-w-5xl mx-auto px-6 py-24">

        <h2 className="text-4xl font-bold mb-10">
          Contact
        </h2>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Left */}
          <div>
            <p className="text-gray-400 mb-6">
              Feel free to reach out for job opportunities, freelance work,
              or collaboration.
            </p>

            <ul className="space-y-4">
              <li>
                📧 Email:
                <a
                  href="mailto:mahmoud.gamea20000@gmail.com"
                  className="text-blue-400 ml-2 hover:underline"
                >
                  mahmoud.gamea20000@gmail.com
                </a>
              </li>

              <li>
                💼 LinkedIn:
                <a
                  href="https://www.linkedin.com/in/mahmoud-gamea-91b24838b/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 ml-2 hover:underline"
                >
                  View Profile
                </a>
              </li>

              <li>📍 Alexandria, Egypt</li>
            </ul>
          </div>

          {/* Right - Form */}
          <form
            ref={formRef}
            onSubmit={sendEmail}
            className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 space-y-4"
          >
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full p-3 bg-black border border-zinc-700 rounded-md"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full p-3 bg-black border border-zinc-700 rounded-md"
            />

            <textarea
              name="message"
              placeholder="Message"
              rows="4"
              required
              className="w-full p-3 bg-black border border-zinc-700 rounded-md"
            />

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 rounded-md hover:bg-blue-700 transition"
            >
              Send Message
            </button>

            <a
              href="https://wa.me/201212694594"
              target="_blank"
              rel="noreferrer"
              className="block text-center py-3 bg-green-600 rounded-md hover:bg-green-700 transition"
            >
              WhatsApp
            </a>
          </form>

        </div>

      </div>
    </section>
  )
}
