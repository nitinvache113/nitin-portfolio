import {
  FaUsers,
  FaChartLine,
  FaDatabase,
  FaCertificate,
  FaBriefcase,
  FaProjectDiagram,
} from "react-icons/fa";

const Stats = () => {
  const stats = [
    {
      icon: <FaUsers />,
      value: "7043+",
      title: "Customers Analyzed",
      color: "text-cyan-400",
    },
    {
      icon: <FaChartLine />,
      value: "82.19%",
      title: "ML Model Accuracy",
      color: "text-purple-400",
    },
    {
      icon: <FaDatabase />,
      value: "9994+",
      title: "Sales Records",
      color: "text-green-400",
    },
    {
      icon: <FaBriefcase />,
      value: "4+",
      title: "Months Internship",
      color: "text-orange-400",
    },
    {
      icon: <FaCertificate />,
      value: "5+",
      title: "Certifications",
      color: "text-pink-400",
    },
    {
      icon: <FaProjectDiagram />,
      value: "3+",
      title: "Major Projects",
      color: "text-yellow-400",
    },
  ];

  return (
    <section
      id="stats"
      className="py-24 px-6 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <h2 className="text-5xl font-bold">
            My <span className="text-cyan-400">Achievements</span>
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Data-driven projects, internships and certifications
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="
              bg-white/5
              backdrop-blur-lg
              border
              border-white/10
              rounded-3xl
              p-8
              text-center
              hover:scale-105
              hover:border-cyan-400
              hover:shadow-xl
              hover:shadow-cyan-500/20
              transition-all
              duration-300
              "
            >
              <div
                className={`text-5xl mb-4 flex justify-center ${item.color}`}
              >
                {item.icon}
              </div>

              <h3
                className={`text-4xl font-bold ${item.color}`}
              >
                {item.value}
              </h3>

              <p className="text-gray-300 mt-3 text-lg">
                {item.title}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Stats;