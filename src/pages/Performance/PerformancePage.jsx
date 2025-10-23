import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./PerformancePage.css";

function PerformancePage() {
  const boards = useSelector((s) => s.boards.boards);

  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayEnd = new Date();
  todayEnd.setHours(23, 59, 59, 999);

  const allTasks = useMemo(() => boards.flatMap((b) => b.tasks), [boards]);

  const todayTasks = allTasks.filter((t) => {
    if (!t.deadline) return false;
    const deadline = new Date(t.deadline);
    return deadline >= todayStart && deadline <= todayEnd;
  });

  // const completedOnTime = todayTasks.filter((t) => {
  //   if (!t.completed || !t.completedAt) return false;
  //   const completedAt = new Date(t.completedAt);
  //   const deadline = new Date(t.deadline);
  //   return completedAt <= deadline;
  // });
    const completedOnTime = todayTasks.filter(t =>
       t.completed && t.completedAt && 
       new Date(t.completedAt) <= new Date(t.deadline));

  const overdue = todayTasks.filter((t) => {
    const deadline = new Date(t.deadline);
    return !t.completed && deadline < new Date();
  });

  const pending = todayTasks.filter(
    (t) => !t.completed && new Date(t.deadline) >= new Date()
  );

  const total = todayTasks.length;
  const productivityPercent = total
    ? ((completedOnTime.length / total) * 100).toFixed(1)
    : 0;

  const chartData = [
    { name: "Completed On Time", value: completedOnTime.length },
    { name: "Overdue", value: overdue.length },
    { name: "Pending", value: pending.length },
  ];

  const COLORS = ["#7b2cbf", "#ef476f", "#ffb703"];

  return (
    <div className="performance-page">
      <Navbar />
      <div className="performance-content">
        <h2>Daily Productivity Overview</h2>
        <p className="summary-text">Tracking todays's progress</p>

        <div className="chart-section">
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={120}
                dataKey="value"
                label
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>

          <div className="productivity-summary">
            <h3>Productivity of the Day</h3>
            <p
              className="productivity-percent"
              style={{
                color:
                  productivityPercent >= 80
                    ? "#06d6a0"
                    : productivityPercent >= 50
                    ? "#ffb703"
                    : "#ef476f",
              }}
            >
              {productivityPercent}%
            </p>
             <p className="productivity-message">
              {productivityPercent >= 80
                ? "🎯Excellent! You're highly productive today!"
                : productivityPercent >= 50
                ? " Good work! Try to complete a few more before the day ends."
                : "⚠️Let's focus! You can catch up before the day’s over."}
            </p>
          </div>
        </div>

        <div className="consistency-tips">
          <h3> Techniques to Stay Consistent</h3>
          <ul>
            <li>⏱ Use the <b>Pomodoro Technique</b> (25 min work, 5 min rest).</li>
            <li>🎯 Set clear daily goals — don’t overcommit.</li>
            <li>📊 Track your progress every evening.</li>
            <li>🔕 Limit distractions — phone-free zones help a lot.</li>
          </ul>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default PerformancePage;
