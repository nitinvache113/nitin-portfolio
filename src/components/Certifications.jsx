import {
  FaCertificate,
  FaAward,
  FaMicrosoft,
  FaDatabase,
  FaChartBar,
} from "react-icons/fa";

const certifications = [
  {
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    icon: <FaDatabase />,
    color: "text-cyan-400",
  },

  {
    title: "Power BI Micro Course",
    issuer: "SkillCourse",
    icon: <FaChartBar />,
    color: "text-yellow-400",
  },

  {
    title: "Microsoft Excel From Basic To Advanced",
    issuer: "Udemy",
    icon: <FaMicrosoft />,
    color: "text-green-400",
  },

  {
    title: "Data Analytics Internship Completion",
    issuer: "Incanto Dynamics",
    icon: <FaAward />,
    color: "text-purple-400",
  },

  {
    title: "Data Analyst Internship Completion",
    issuer: "UpDate Pvt Ltd",
    icon: <FaCertificate />,
    color: "text-orange-400",
  },
];

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="py-24 px-6 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            My{" "}
            <span className="text-cyan-400">
              Certifications
            </span>
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Professional Certifications & Internship Achievements
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {certifications.map((cert, index) => (
            <div
              key={index}
              className="
              bg-white/5
              backdrop-blur-lg
              border
              border-white/10
              rounded-3xl
              p-8
              hover:scale-105
              hover:border-cyan-400
              hover:shadow-xl
              hover:shadow-cyan-500/20
              transition-all
              duration-300
              "
            >
              <div
                className={`text-5xl mb-6 ${cert.color}`}
              >
                {cert.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {cert.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {cert.issuer}
              </p>

              <div
                className="
                mt-6
                inline-block
                px-4
                py-2
                rounded-full
                bg-cyan-500/10
                border
                border-cyan-500/20
                text-cyan-300
                text-sm
                "
              >
                Certified
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Certifications;