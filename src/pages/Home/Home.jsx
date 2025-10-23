
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import "./Home.css";
import taskImg from "../../assets/task.jpg";

function Home() {
  const boards = useSelector((s) => s.boards.boards);
  const user = useSelector((s) => s.auth.user);
  const navigate = useNavigate();

  const username = user?.username || "Guest";

  // Task stats (only for signed-in users)
  const totalTasks = boards.reduce((acc, b) => acc + b.tasks.length, 0);
  const completedTasks = boards.reduce(
    (acc, b) => acc + b.tasks.filter((t) => t.completed).length,
    0
  );
  const pendingTasks = totalTasks - completedTasks;

  // Feedback carousel
  const feedbacks = [
    { quote: "Tazly keeps me organized and productive!", name: "Ananya" },
    { quote: "I love how simple yet powerful it is.", name: "Rohan" },
    { quote: "Finally, a planner that actually helps me finish things!", name: "Meera" },
    { quote: "Helps me manage my projects easily every day.", name: "Karan" },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % feedbacks.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [feedbacks.length]);

  const next = () => setIndex((prev) => (prev + 1) % feedbacks.length);
  const prev = () => setIndex((prev) => (prev - 1 + feedbacks.length) % feedbacks.length);

  const handleButtonClick = () => {
    if (user) {
      navigate("/boards");
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="home-page">
      <Navbar />

      <div className="home-content">
        {/* Hero / Welcome Section */}
        <section className="hero">
          <div className="hero-text">
            <h1>{user ? `Welcome back, ${user.username} !` : "Welcome, Guest !"}</h1>
            <p>
              {user
                ? "Plan, manage, and complete your daily goals efficiently with TaskFlow."
                : "Explore Tazly and see how easily you can organize your day!"}
            </p>
            <button onClick={handleButtonClick}>
              {user ? "View My Boards" : "Get Started"}
            </button>
          </div>
          <img src={taskImg} alt="TaskFlow" className="hero-img" />
        </section>

        {/* Task Summary Section (only for signed-in users) */}
        {user && (
          <section
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "15px",
              marginTop: "100px",
            }}
          >
            <div className="summary-card total">
              <h3>Total Tasks</h3>
              <p>{totalTasks}</p>
            </div>
            <div className="summary-card completed">
              <h3>Completed</h3>
              <p>{completedTasks}</p>
            </div>
            <div className="summary-card pending">
              <h3>Pending</h3>
              <p>{pendingTasks}</p>
            </div>
          </section>
        )}

        {/* Feedback Carousel */}
        <section className="feedback-section">
          <h2>User Feedback</h2>
          <div className="carousel">
            <button className="prev" onClick={prev}>
              ❮
            </button>
            <div className="feedback-card">
              <p>“{feedbacks[index].quote}”</p>
              <span>- {feedbacks[index].name}</span>
            </div>
            <button className="next" onClick={next}>
              ❯
            </button>
          </div>

          <div className="carousel-dots">
            {feedbacks.map((_, i) => (
              <span
                key={i}
                className={i === index ? "dot active-dot" : "dot"}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="features">
          <h2>Why Choose Tazly?</h2>
          <div className="feature-cards">
            <div className="feature-card">📅 Smart Deadline Reminders</div>
            <div className="feature-card">📊 Visual Task Progress</div>
            <div className="feature-card">👥 Team Collaboration Boards</div>
            <div className="feature-card">💡 Clean & Minimal UI</div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

export default Home;

