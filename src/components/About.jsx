import { FaUserGraduate, FaDatabase, FaBrain, FaChartLine } from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="py-24 px-6 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          About <span className="text-cyan-400">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Left Side */}
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8">

            <h3 className="text-3xl font-bold mb-6 text-cyan-400">
              Data Analyst & Data Science Enthusiast
            </h3>

            <p className="text-gray-300 leading-8 text-lg">
              Hi, I'm <span className="text-cyan-400 font-semibold">Nitin S Vachche</span>,
              a Computer Science Engineering student graduating in 2026
              with a CGPA of <span className="text-cyan-400">8.4</span>.

              I am passionate about Data Analytics, Data Science,
              Artificial Intelligence, Machine Learning, and Business
              Intelligence.

              My goal is to transform raw data into meaningful insights
              that help businesses make smarter decisions.
            </p>

            <p className="text-gray-400 mt-6 leading-8">
              I have completed internships in Data Analytics and Data
              Analysis, worked on Machine Learning projects, and built
              interactive Power BI dashboards for business reporting,
              customer analytics, sales analytics, and churn prediction.
            </p>

          </div>

          {/* Right Side */}
          <div className="grid grid-cols-2 gap-6">

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 hover:scale-105 transition-all">
              <FaUserGraduate className="text-cyan-400 text-4xl mb-4" />
              <h3 className="font-bold text-xl">
                Education
              </h3>
              <p className="text-gray-400 mt-2">
                Computer Science Engineering
                <br />
                CGPA: 8.4
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 hover:scale-105 transition-all">
              <FaDatabase className="text-green-400 text-4xl mb-4" />
              <h3 className="font-bold text-xl">
                Analytics
              </h3>
              <p className="text-gray-400 mt-2">
                Power BI, Excel,
                SQL, Pandas,
                NumPy
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 hover:scale-105 transition-all">
              <FaBrain className="text-purple-400 text-4xl mb-4" />
              <h3 className="font-bold text-xl">
                AI / ML
              </h3>
              <p className="text-gray-400 mt-2">
                Machine Learning,
                Scikit-Learn,
                Logistic Regression
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 hover:scale-105 transition-all">
              <FaChartLine className="text-orange-400 text-4xl mb-4" />
              <h3 className="font-bold text-xl">
                Experience
              </h3>
              <p className="text-gray-400 mt-2">
                4+ Months
                Internship Experience
              </p>
            </div>

          </div>

        </div>

        {/* Highlights */}
        <div className="grid md:grid-cols-4 gap-6 mt-12">

          <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-5 text-center">
            <h3 className="text-3xl font-bold text-cyan-400">7043+</h3>
            <p className="text-gray-300 mt-2">Customers Analyzed</p>
          </div>

          <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-5 text-center">
            <h3 className="text-3xl font-bold text-purple-400">82.19%</h3>
            <p className="text-gray-300 mt-2">ML Accuracy</p>
          </div>

          <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-5 text-center">
            <h3 className="text-3xl font-bold text-green-400">5009+</h3>
            <p className="text-gray-300 mt-2">Orders Analyzed</p>
          </div>

          <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-5 text-center">
            <h3 className="text-3xl font-bold text-orange-400">5+</h3>
            <p className="text-gray-300 mt-2">Certifications</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;