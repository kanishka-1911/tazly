
import React, { useState } from "react";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addTask, toggleTask, editTask, deleteTask } from "../../features/boards/boardsSlice.js";
import { FaEdit, FaTrash } from "react-icons/fa";
import "./BoardPage.css";

function BoardPage() {
  const { boardId } = useParams();
  const boards = useSelector((s) => s.boards.boards);
  const user = useSelector((s) => s.auth.user); // CURRENT USER
  const dispatch = useDispatch();
  const board = boards.find((b) => b.id === boardId);

  const [taskText, setTaskText] = useState("");
  const [deadline, setDeadline] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editDeadline, setEditDeadline] = useState("");

  if (!user) return <p>Please log in to view boards</p>;
  if (!board) return <p>Board not found</p>;

  const handleAddTask = () => {
    if (!taskText || !deadline) return;
    dispatch(addTask({ username: user.username, boardId, text: taskText, deadline }));
    setTaskText("");
    setDeadline("");
  };

  const handleToggle = (taskId) => {
    dispatch(toggleTask({ username: user.username, boardId, taskId }));
  };

  const handleEdit = (task) => {
    setEditingTaskId(task.id);
    setEditText(task.text);
    setEditDeadline(task.deadline);
  };

  const handleSaveEdit = () => {
    if (!editText || !editDeadline) return;
    dispatch(editTask({ username: user.username, boardId, taskId: editingTaskId, newText: editText, newDeadline: editDeadline }));
    setEditingTaskId(null);
  };

  const handleDelete = (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      dispatch(deleteTask({ username: user.username, boardId, taskId }));
    }
  };

  return (
    <div className="board-page">
      <Navbar />
      <div className="board-content">
        <h2>{board.name}</h2>

        <div className="add-task">
          <input placeholder="Task Name" value={taskText} onChange={e => setTaskText(e.target.value)} />
          <input type="datetime-local" value={deadline} onChange={e => setDeadline(e.target.value)} />
          <button onClick={handleAddTask}>Add Task</button>
        </div>

        <div className="tasks-list">
          {board.tasks.map(t => (
            <div key={t.id} className={`task-card ${t.completed ? "completed" : ""}`}>
              {editingTaskId === t.id ? (
                <div className="edit-mode">
                  <input value={editText} onChange={e => setEditText(e.target.value)} />
                  <input type="datetime-local" value={editDeadline} onChange={e => setEditDeadline(e.target.value)} />
                  <button onClick={handleSaveEdit} style={{ margin: "10px" }}>Save</button>
                  <button onClick={() => setEditingTaskId(null)}>Cancel</button>
                </div>
              ) : (
                <>
                  <div>
                    <h4>{t.text}</h4>
                    <p>Deadline: {new Date(t.deadline).toLocaleString()}</p>
                  </div>

                  <div className="task-actions">
                    <button onClick={() => handleToggle(t.id)}>{t.completed ? "Undo" : "Complete"}</button>
                    <FaEdit className="icon edit-icon" title="Edit Task" onClick={() => handleEdit(t)} />
                    <FaTrash className="icon delete-icon" title="Delete Task" onClick={() => handleDelete(t.id)} />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default BoardPage;
