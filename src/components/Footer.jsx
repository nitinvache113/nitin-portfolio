import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="
      bg-slate-950
      border-t
      border-white/10
      text-white
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Brand */}

          <div>

            <h2 className="text-3xl font-black text-cyan-400">
              Nitin S Vachche
            </h2>

            <p className="text-gray-400 mt-4 leading-7">
              Data Analyst • Data Science Enthusiast • AI/ML Learner

              <br />
              Passionate about transforming raw data into
              meaningful insights through Analytics,
              Machine Learning and Business Intelligence.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-bold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <a
                  href="#home"
                  className="hover:text-cyan-400 transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="hover:text-cyan-400 transition"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#skills"
                  className="hover:text-cyan-400 transition"
                >
                  Skills
                </a>
              </li>

              <li>
                <a
                  href="#projects"
                  className="hover:text-cyan-400 transition"
                >
                  Projects
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="hover:text-cyan-400 transition"
                >
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-bold mb-5">
              Connect
            </h3>

            <div className="space-y-4 text-gray-400">

              <p>
                📧 vachenitin@gmail.com
              </p>

              <p>
                📱 +91 9591417343
              </p>

              <p>
                📍 Vijayapura, Karnataka
              </p>

            </div>

            {/* Social Icons */}

            <div className="flex gap-4 mt-6">

              <a
                href="https://github.com/nitinvache113/projects"
                target="_blank"
                rel="noreferrer"
                className="
                p-3
                bg-white/5
                border
                border-white/10
                rounded-full
                hover:border-cyan-400
                hover:scale-110
                transition-all
                "
              >
                <FaGithub size={20} />
              </a>

              <a
                href="https://www.linkedin.com/in/nitin-v-a54a61329"
                target="_blank"
                rel="noreferrer"
                className="
                p-3
                bg-white/5
                border
                border-white/10
                rounded-full
                hover:border-cyan-400
                hover:scale-110
                transition-all
                "
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="mailto:vachenitin@gmail.com"
                className="
                p-3
                bg-white/5
                border
                border-white/10
                rounded-full
                hover:border-cyan-400
                hover:scale-110
                transition-all
                "
              >
                <FaEnvelope size={20} />
              </a>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div
          className="
          border-t
          border-white/10
          mt-12
          pt-8
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          "
        >

          <p className="text-gray-500 text-center">
            © 2026 Nitin S Vachche. All Rights Reserved.
          </p>

          <a
            href="#home"
            className="
            mt-4
            md:mt-0
            flex
            items-center
            gap-2
            text-cyan-400
            hover:text-cyan-300
            transition
            "
          >
            Back To Top
            <FaArrowUp />
          </a>

        </div>

      </div>
    </footer>
  );
};

export default Footer;