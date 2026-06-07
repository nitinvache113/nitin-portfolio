import {
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";

import { TypeAnimation } from "react-type-animation";

const Hero = () => {
  const techStack = [
    "Python",
    "SQL",
    "Power BI",
    "Machine Learning",
    "Excel",
    "Pandas",
  ];

  return (
    <section
      id="home"
      className="
      min-h-screen
      flex
      items-center
      px-8
      pt-24
      bg-[#050816]
      text-white
      relative
      overflow-hidden
      "
    >
      {/* Background Glow */}

      <div className="absolute top-0 left-0 w-96 h-96 bg-[#E6B8AF]/10 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}

        <div>

          <div
            className="
            inline-flex
            items-center
            gap-2
            px-5
            py-2
            rounded-full
            border
            border-white/10
            bg-white/5
            mb-8
            "
          >
            🚀 Open To Work
          </div>

          <h1
            className="
            text-6xl
            md:text-8xl
            font-black
            leading-none
            "
          >
            DATA ANALYST

            <br />

            <span className="text-[#E6B8AF]">
              & DATA SCIENTIST
            </span>
          </h1>

          <h2 className="text-2xl mt-6 font-semibold">
            Nitin S Vachche
          </h2>

          <div className="mt-6 text-2xl font-bold">

            <TypeAnimation
              sequence={[
                "Power BI Specialist",
                2000,
                "Machine Learning Enthusiast",
                2000,
                "Business Intelligence Analyst",
                2000,
              ]}
              repeat={Infinity}
            />

          </div>

          <p
            className="
            mt-8
            text-gray-400
            text-lg
            leading-8
            max-w-2xl
            "
          >
            Computer Science Engineering Student
            passionate about Data Analytics,
            Machine Learning, Power BI and
            Business Intelligence.

            Transforming raw data into actionable
            business insights through analytics,
            visualization and predictive modeling.
          </p>

          {/* Tech Stack */}

          <div className="flex flex-wrap gap-3 mt-8">

            {techStack.map((item) => (
              <span
                key={item}
                className="
                px-4
                py-2
                rounded-full
                bg-white/5
                border
                border-white/10
                "
              >
                {item}
              </span>
            ))}

          </div>

          {/* Buttons */}

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="#projects"
              className="
              px-7
              py-4
              rounded-full
              bg-[#E6B8AF]
              text-black
              font-semibold
              flex
              items-center
              gap-2
              "
            >
              View Projects

              <FaArrowRight />
            </a>

            <a
              href="/resume.pdf"
              download
              className="
              px-7
              py-4
              rounded-full
              border
              border-white/10
              flex
              items-center
              gap-2
              "
            >
              <FaDownload />
              Download Resume
            </a>

          </div>

          {/* Social */}

          <div className="flex gap-4 mt-8">

            <a
              href="https://github.com/nitinvache113/projects"
              target="_blank"
              rel="noreferrer"
              className="
              w-12 h-12
              flex items-center justify-center
              rounded-full
              border border-white/10
              "
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/nitin-v-a54a61329"
              target="_blank"
              rel="noreferrer"
              className="
              w-12 h-12
              flex items-center justify-center
              rounded-full
              bg-[#E6B8AF]
              text-black
              "
            >
              <FaLinkedin />
            </a>

          </div>

          {/* Stats */}

          <div className="grid grid-cols-4 gap-6 mt-12">

            <div>
              <h3 className="text-3xl font-bold">
                8.4
              </h3>
              <p className="text-gray-400">
                CGPA
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">
                2+
              </h3>
              <p className="text-gray-400">
                Internships
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">
                6+
              </h3>
              <p className="text-gray-400">
                Projects
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold">
                5+
              </h3>
              <p className="text-gray-400">
                Certifications
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div
  className="
  relative
  flex
  justify-center
  translate-y-[-280px]
  "
>

      <img
      src="/profile.jpg"
      alt="Nitin S Vachche"
      className="
      w-[320px]
      h-[320px]
      md:w-[420px]
      md:h-[420px]
      rounded-full
      object-cover
      border-[6px]
      border-[#081120]
      "
    />

        </div>

      </div>
    </section>
  );
};

export default Hero;