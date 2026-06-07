import { useState } from "react";
import { motion } from "framer-motion";
import {
FaGithub,
FaBrain,
FaChartLine,
FaDatabase,
FaChartBar,
} from "react-icons/fa";

const filters = [
"All",
"Analytics",
"Machine Learning",
"Power BI",
];

const projects = [
{
title: "Customer Churn Prediction",
category: "Machine Learning",
icon: <FaBrain />,
tech: "Python • Scikit-Learn • Power BI",
description:
"Built a machine learning model to predict customer churn using Logistic Regression.",
achievements: [
"82.19% Accuracy",
"7043 Customers Analyzed",
"Customer Segmentation",
],
},

{
title: "Customer Analytics Dashboard",
category: "Analytics",
icon: <FaChartBar />,
tech: "Power BI • Excel",
description:
"Interactive dashboard for customer segmentation and revenue insights.",
achievements: [
"Revenue Analysis",
"Business KPIs",
"Customer Insights",
],
},

{
title: "Churn Analytics Dashboard",
category: "Power BI",
icon: <FaChartLine />,
tech: "Power BI • Analytics",
description:
"Dashboard identifying churn factors and retention opportunities.",
achievements: [
"Retention Metrics",
"Contract Analysis",
"Payment Analysis",
],
},

{
title: "Predictive Analytics Dashboard",
category: "Machine Learning",
icon: <FaBrain />,
tech: "Machine Learning • Analytics",
description:
"Predictive dashboard showing future trends and business outcomes.",
achievements: [
"Future Trend Analysis",
"Risk Identification",
"Revenue Prediction",
],
},

{
title: "E-Commerce Sales Analytics",
category: "Analytics",
icon: <FaDatabase />,
tech: "Python • SQL • Power BI",
description:
"Sales and profit analytics dashboard using 9994 sales records.",
achievements: [
"2.3M Sales",
"5009 Orders",
"Profit Analysis",
],
},

{
title: "Bank Loan Risk Analysis",
category: "Power BI",
icon: <FaChartLine />,
tech: "SQL • Python • Power BI",
description:
"Loan default prediction and borrower risk assessment.",
achievements: [
"Risk Segmentation",
"Credit Insights",
"Financial KPIs",
],
},
];

const Projects = () => {
const [selectedFilter, setSelectedFilter] =
useState("All");

const filteredProjects =
selectedFilter === "All"
? projects
: projects.filter(
(project) =>
project.category === selectedFilter
);

return ( <section
   id="projects"
   className="py-24 px-6 bg-slate-950 text-white"
 > <div className="max-w-7xl mx-auto">

```
    <div className="text-center mb-16">

      <h2 className="text-5xl font-bold">
        Featured
        <span className="text-cyan-400">
          {" "}
          Projects
        </span>
      </h2>

      <p className="text-gray-400 mt-4">
        Data Analytics, Machine Learning
        and Business Intelligence Projects
      </p>

    </div>

    <div className="flex justify-center flex-wrap gap-4 mb-12">

      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() =>
            setSelectedFilter(filter)
          }
          className={`px-5 py-3 rounded-xl transition-all
          ${
            selectedFilter === filter
              ? "bg-cyan-500 text-white"
              : "bg-white/5 border border-white/10"
          }`}
        >
          {filter}
        </button>
      ))}

    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      {filteredProjects.map(
        (project, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 50,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="
            bg-white/5
            backdrop-blur-lg
            border
            border-white/10
            rounded-3xl
            p-6
            hover:border-cyan-400
            hover:shadow-xl
            hover:shadow-cyan-500/20
            transition-all
            "
          >
            <div className="text-4xl text-cyan-400 mb-4">
              {project.icon}
            </div>

            <h3 className="text-2xl font-bold">
              {project.title}
            </h3>

            <p className="text-cyan-400 mt-2">
              {project.tech}
            </p>

            <p className="text-gray-400 mt-4">
              {project.description}
            </p>

            <div className="mt-6">

              <h4 className="font-semibold mb-3">
                Highlights
              </h4>

              <ul className="space-y-2">

                {project.achievements.map(
                  (item, idx) => (
                    <li
                      key={idx}
                      className="flex gap-2 text-gray-300"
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

            <a
              href="https://github.com/nitinvache113/projects"
              target="_blank"
              rel="noreferrer"
              className="
              mt-6
              inline-flex
              items-center
              gap-2
              bg-cyan-500
              px-5
              py-3
              rounded-xl
              hover:bg-cyan-600
              transition-all
              "
            >
              <FaGithub />
              View Project
            </a>

          </motion.div>
        )
      )}

    </div>

  </div>
</section>

);
};

export default Projects;
