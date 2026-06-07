import {
  FaBriefcase,
  FaChartLine,
  FaDatabase,
  FaFileExcel,
  FaChartBar,
  FaLaptopCode,
} from "react-icons/fa";

const Experience = () => {
  const experiences = [
    {
      company: "Incanto Dynamics",
      role: "Data Analytics Intern",
      duration: "3 Months",
      color: "cyan",
      icon: <FaChartLine />,
      responsibilities: [
        "Performed Data Cleaning and Data Preprocessing using Python",
        "Conducted Exploratory Data Analysis (EDA)",
        "Built KPI Dashboards and Business Reports",
        "Analyzed Customer and Sales Data",
        "Generated Business Insights for Decision Making",
        "Worked with Excel and Power BI Visualizations",
      ],
    },
    {
      company: "UpDate Pvt Ltd",
      role: "Data Analyst Intern",
      duration: "1 Month",
      color: "purple",
      icon: <FaDatabase />,
      responsibilities: [
        "Created Interactive Reports and Dashboards",
        "Performed Data Validation and Data Quality Checks",
        "Analyzed Business Performance Metrics",
        "Generated Excel-Based Reports",
        "Worked on Data Visualization and Analytics",
        "Prepared Performance Insights for Stakeholders",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="py-24 px-6 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-20">

          <h2 className="text-5xl font-bold">
            Professional{" "}
            <span className="text-cyan-400">
              Experience
            </span>
          </h2>

          <p className="text-gray-400 mt-4 text-lg">
            Internship Experience & Practical Industry Exposure
          </p>

        </div>

        {/* Timeline */}

        <div className="relative">

          {/* Vertical Line */}

          <div
            className="
            absolute
            left-6
            top-0
            w-1
            h-full
            bg-gradient-to-b
            from-cyan-400
            to-purple-500
            "
          ></div>

          <div className="space-y-12">

            {experiences.map((exp, index) => (
              <div
                key={index}
                className="
                relative
                pl-20
                "
              >
                {/* Timeline Dot */}

                <div
                  className="
                  absolute
                  left-0
                  top-5
                  w-12
                  h-12
                  rounded-full
                  bg-slate-900
                  border-4
                  border-cyan-400
                  flex
                  items-center
                  justify-center
                  text-cyan-400
                  text-xl
                  "
                >
                  {exp.icon}
                </div>

                {/* Card */}

                <div
                  className="
                  bg-white/5
                  backdrop-blur-lg
                  border
                  border-white/10
                  rounded-3xl
                  p-8
                  hover:scale-[1.02]
                  hover:border-cyan-400
                  transition-all
                  duration-300
                  "
                >

                  <div className="flex flex-col md:flex-row md:justify-between">

                    <div>

                      <h3 className="text-3xl font-bold">
                        {exp.role}
                      </h3>

                      <h4
                        className="
                        text-cyan-400
                        text-xl
                        mt-2
                        "
                      >
                        {exp.company}
                      </h4>

                    </div>

                    <div
                      className="
                      mt-4
                      md:mt-0
                      bg-cyan-500/10
                      border
                      border-cyan-500/20
                      px-5
                      py-2
                      rounded-xl
                      h-fit
                      "
                    >
                      {exp.duration}
                    </div>

                  </div>

                  {/* Responsibilities */}

                  <div className="mt-8">

                    <h4 className="text-xl font-semibold mb-4">
                      Key Responsibilities
                    </h4>

                    <ul className="space-y-3">

                      {exp.responsibilities.map(
                        (item, idx) => (
                          <li
                            key={idx}
                            className="
                            text-gray-300
                            flex
                            items-start
                            gap-3
                            "
                          >
                            <span className="text-cyan-400">
                              ✓
                            </span>

                            {item}
                          </li>
                        )
                      )}

                    </ul>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* Experience Highlights */}

        <div className="grid md:grid-cols-4 gap-6 mt-20">

          <div
            className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-6
            text-center
            "
          >
            <FaBriefcase className="text-4xl text-cyan-400 mx-auto mb-4" />

            <h3 className="text-3xl font-bold">
              4+
            </h3>

            <p className="text-gray-400">
              Months Experience
            </p>
          </div>

          <div
            className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-6
            text-center
            "
          >
            <FaChartBar className="text-4xl text-green-400 mx-auto mb-4" />

            <h3 className="text-3xl font-bold">
              10+
            </h3>

            <p className="text-gray-400">
              Analytics Reports
            </p>
          </div>

          <div
            className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-6
            text-center
            "
          >
            <FaFileExcel className="text-4xl text-yellow-400 mx-auto mb-4" />

            <h3 className="text-3xl font-bold">
              5+
            </h3>

            <p className="text-gray-400">
              Dashboards Built
            </p>
          </div>

          <div
            className="
            bg-white/5
            border
            border-white/10
            rounded-3xl
            p-6
            text-center
            "
          >
            <FaLaptopCode className="text-4xl text-purple-400 mx-auto mb-4" />

            <h3 className="text-3xl font-bold">
              3+
            </h3>

            <p className="text-gray-400">
              Analytics Projects
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;