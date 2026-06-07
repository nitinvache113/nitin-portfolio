import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            Get In{" "}
            <span className="text-cyan-400">
              Touch
            </span>
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Open to Data Analyst, Data Science,
            Business Analyst and AI/ML Opportunities
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Side */}

          <div
            className="
            bg-white/5
            backdrop-blur-lg
            border
            border-white/10
            rounded-3xl
            p-8
            "
          >

            <h3 className="text-3xl font-bold mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">

                <div className="text-cyan-400 text-2xl">
                  <FaEnvelope />
                </div>

                <div>
                  <p className="text-gray-400">
                    Email
                  </p>

                  <p className="font-semibold">
                    vachenitin@gmail.com
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="text-green-400 text-2xl">
                  <FaPhone />
                </div>

                <div>
                  <p className="text-gray-400">
                    Mobile
                  </p>

                  <p className="font-semibold">
                    +91 9591417343
                  </p>
                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="text-orange-400 text-2xl">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <p className="text-gray-400">
                    Location
                  </p>

                  <p className="font-semibold">
                    Vijayapura, Karnataka, India
                  </p>
                </div>

              </div>

            </div>

            {/* Social Links */}

            <div className="flex gap-5 mt-10">

              <a
                href="https://github.com/nitinvache113/projects"
                target="_blank"
                rel="noreferrer"
                className="
                bg-white/5
                border
                border-white/10
                p-4
                rounded-full
                hover:border-cyan-400
                hover:scale-110
                transition-all
                "
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://www.linkedin.com/in/nitin-v-a54a61329"
                target="_blank"
                rel="noreferrer"
                className="
                bg-white/5
                border
                border-white/10
                p-4
                rounded-full
                hover:border-cyan-400
                hover:scale-110
                transition-all
                "
              >
                <FaLinkedin size={24} />
              </a>

            </div>

          </div>

          {/* Right Side */}

          <div
            className="
            bg-white/5
            backdrop-blur-lg
            border
            border-white/10
            rounded-3xl
            p-8
            "
          >

            <h3 className="text-3xl font-bold mb-8">
              Send Message
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="
                w-full
                p-4
                bg-slate-900
                border
                border-white/10
                rounded-xl
                outline-none
                "
              />

              <input
                type="email"
                placeholder="Your Email"
                className="
                w-full
                p-4
                bg-slate-900
                border
                border-white/10
                rounded-xl
                outline-none
                "
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="
                w-full
                p-4
                bg-slate-900
                border
                border-white/10
                rounded-xl
                outline-none
                "
              ></textarea>

              <button
                className="
                flex
                items-center
                gap-3
                bg-cyan-500
                px-8
                py-4
                rounded-xl
                font-semibold
                hover:bg-cyan-600
                transition-all
                "
              >
                <FaPaperPlane />

                Send Message
              </button>

            </form>

          </div>

        </div>

        {/* Availability Banner */}

        <div
          className="
          mt-16
          bg-gradient-to-r
          from-cyan-500/20
          to-purple-500/20
          border
          border-white/10
          rounded-3xl
          p-8
          text-center
          "
        >

          <h3 className="text-3xl font-bold">
            🚀 Currently Open To Opportunities
          </h3>

          <p className="text-gray-300 mt-4 text-lg">
            Seeking Data Analyst, Data Science,
            Business Analyst and AI/ML Roles
          </p>

        </div>

      </div>
    </section>
  );
};

export default Contact;