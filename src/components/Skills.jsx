import {
  FaPython,
  FaDatabase,
  FaChartBar,
  FaGithub,
  FaBrain,
  FaCode,
} from "react-icons/fa";

const Skills = () => {
  const skillCategories = [
    {
      icon: <FaPython className="text-5xl text-yellow-400" />,
      title: "Programming",
      skills: ["Python", "SQL"],
    },
    {
      icon: <FaChartBar className="text-5xl text-cyan-400" />,
      title: "Data Analytics",
      skills: [
        "Power BI",
        "Excel",
        "Pandas",
        "NumPy",
        "Data Cleaning",
        "EDA",
      ],
    },
    {
      icon: <FaBrain className="text-5xl text-purple-400" />,
      title: "Machine Learning",
      skills: [
        "Scikit-Learn",
        "Logistic Regression",
        "Classification",
        "Predictive Analytics",
      ],
    },
    {
      icon: <FaDatabase className="text-5xl text-green-400" />,
      title: "Databases",
      skills: [
        "MySQL",
        "SQL Queries",
        "Data Modeling",
      ],
    },
    {
      icon: <FaGithub className="text-5xl text-white" />,
      title: "Tools",
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "Jupyter Notebook",
      ],
    },
    {
      icon: <FaCode className="text-5xl text-orange-400" />,
      title: "Soft Skills",
      skills: [
        "Problem Solving",
        "Critical Thinking",
        "Communication",
        "Team Collaboration",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 px-6 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Technical <span className="text-cyan-400">Skills</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {skillCategories.map((category, index) => (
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
              transition-all
              duration-300
              "
            >
              <div className="mb-5">
                {category.icon}
              </div>

              <h3 className="text-2xl font-bold mb-5">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="
                    bg-cyan-500/10
                    border
                    border-cyan-500/20
                    text-cyan-300
                    px-4
                    py-2
                    rounded-full
                    text-sm
                    "
                  >
                    {skill}
                  </span>
                ))}

              </div>
            </div>
          ))}

        </div>

        {/* Skill Proficiency */}

        <div className="mt-20">

          <h3 className="text-4xl font-bold text-center mb-12">
            Skill Proficiency
          </h3>

          <div className="space-y-8 max-w-5xl mx-auto">

            {[
              { skill: "Python", value: "85%" },
              { skill: "SQL", value: "80%" },
              { skill: "Power BI", value: "85%" },
              { skill: "Excel", value: "90%" },
              { skill: "Machine Learning", value: "75%" },
            ].map((item, index) => (
              <div key={index}>

                <div className="flex justify-between mb-2">
                  <span>{item.skill}</span>
                  <span>{item.value}</span>
                </div>

                <div className="w-full h-4 bg-gray-700 rounded-full">

                  <div
                    className="h-4 bg-cyan-400 rounded-full"
                    style={{
                      width: item.value,
                    }}
                  ></div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;