import { useState } from "react";
import {
  FaRobot,
  FaTimes,
  FaPaperPlane,
} from "react-icons/fa";

const AIAssistant = () => {
  const [open, setOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi 👋 I'm Nitin AI Assistant. Ask me about skills, projects, internships, certifications or contact details.",
    },
  ]);

  const [question, setQuestion] = useState("");

  const getAnswer = (query) => {
    const q = query.toLowerCase();

    if (q.includes("skill")) {
      return "Nitin's key skills include Python, SQL, Power BI, Excel, Machine Learning, Pandas, NumPy, Scikit-Learn, GitHub and Data Analytics.";
    }

    if (q.includes("project")) {
      return "Nitin built Customer Churn Prediction, Customer Analytics Dashboard, Predictive Analytics Dashboard, E-Commerce Analytics and Bank Loan Risk Analysis projects.";
    }

    if (
      q.includes("experience") ||
      q.includes("internship")
    ) {
      return "Nitin completed a 3-month Data Analytics Internship at Incanto Dynamics and a 1-month Data Analyst Internship at UpDate Pvt Ltd.";
    }

    if (q.includes("education")) {
      return "Nitin is pursuing Computer Science Engineering and has a CGPA of 8.4.";
    }

    if (q.includes("certificate")) {
      return "Nitin has certifications in Data Science (Cisco), Power BI, Advanced Excel and internship completion certificates.";
    }

    if (q.includes("contact")) {
      return "Email: vachenitin@gmail.com | Mobile: +91 9591417343";
    }

    return "Try asking about skills, projects, internships, certifications, education or contact information.";
  };

  const sendMessage = () => {
    if (!question.trim()) return;

    const userMessage = {
      sender: "user",
      text: question,
    };

    const botMessage = {
      sender: "bot",
      text: getAnswer(question),
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
      botMessage,
    ]);

    setQuestion("");
  };

  return (
    <>
      {/* Floating Button */}

      <button
        onClick={() => setOpen(!open)}
        className="
        fixed
        bottom-6
        left-6
        z-50
        bg-cyan-500
        p-4
        rounded-full
        shadow-xl
        hover:scale-110
        transition-all
        "
      >
        {open ? <FaTimes /> : <FaRobot />}
      </button>

      {/* Chat Window */}

      {open && (
        <div
          className="
          fixed
          bottom-24
          left-6
          w-[380px]
          h-[500px]
          bg-slate-900
          border
          border-cyan-500/20
          rounded-3xl
          flex
          flex-col
          overflow-hidden
          z-50
          shadow-2xl
          "
        >
          {/* Header */}

          <div
            className="
            bg-cyan-500
            p-4
            font-bold
            text-white
            "
          >
            🤖 Nitin AI Assistant
          </div>

          {/* Messages */}

          <div
            className="
            flex-1
            overflow-y-auto
            p-4
            space-y-3
            "
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-3 rounded-xl max-w-[85%]
                ${
                  msg.sender === "user"
                    ? "bg-cyan-500 ml-auto"
                    : "bg-slate-800"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Suggestions */}

          <div className="px-4 pb-2 text-xs text-gray-400">
            Try:
            Skills • Projects • Internships • Education
          </div>

          {/* Input */}

          <div
            className="
            p-4
            border-t
            border-white/10
            flex
            gap-2
            "
          >
            <input
              type="text"
              value={question}
              placeholder="Ask something..."
              onChange={(e) =>
                setQuestion(e.target.value)
              }
              onKeyDown={(e) =>
                e.key === "Enter" && sendMessage()
              }
              className="
              flex-1
              p-3
              rounded-xl
              bg-slate-800
              border
              border-white/10
              outline-none
              "
            />

            <button
              onClick={sendMessage}
              className="
              bg-cyan-500
              p-3
              rounded-xl
              "
            >
              <FaPaperPlane />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;