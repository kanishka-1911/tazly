

// import React, { useState } from "react";
// import Navbar from "../../components/Navbar.jsx";
// import Footer from "../../components/Footer.jsx";
// import { useSelector, useDispatch } from "react-redux";
// import { addBoard, editBoard, deleteBoard } from "../../features/boards/boardsSlice.js";
// import { Link } from "react-router-dom";
// import { FaEdit, FaTrash } from "react-icons/fa";
// import "./MyBoards.css";

// function MyBoards() {
//   const boards = useSelector((s) => s.boards.boards);
//   const dispatch = useDispatch();
//   const [boardName, setBoardName] = useState("");

//   const [editingBoardId, setEditingBoardId] = useState(null);
//   const [editBoardName, setEditBoardName] = useState("");

//   const handleAddBoard = () => {
//     if (boardName.trim() === "") return;
//     dispatch(addBoard(boardName));
//     setBoardName("");
//   };

//   const handleEdit = (board) => {
//     setEditingBoardId(board.id);
//     setEditBoardName(board.name);
//   };

//   const handleSaveEdit = () => {
//     if (editBoardName.trim() === "") return;
//     dispatch(editBoard({ boardId: editingBoardId, newName: editBoardName }));
//     setEditingBoardId(null);
//     setEditBoardName("");
//   };

//   const handleDelete = (boardId) => {
//     if (window.confirm("Are you sure you want to delete this board?")) {
//       dispatch(deleteBoard({ boardId }));
//     }
//   };

//   return (
//     <div className="myboards-page">
//       <Navbar />
//       <div className="boards-content">
//         <h2>My Boards</h2>

//         {/* Add New Board */}
//         <div className="add-board">
//           <input
//             placeholder="New Board Name"
//             value={boardName}
//             onChange={(e) => setBoardName(e.target.value)}
//           />
//           <button onClick={handleAddBoard}>Add Board</button>
//         </div>

//         {/* Boards List */}
//         <div className="boards-list">
//           {boards.map((b) => (
//             <div key={b.id} className="board-card">
//               {editingBoardId === b.id ? (
//                 <div className="edit-mode">
//                   <input
//                     value={editBoardName}
//                     onChange={(e) => setEditBoardName(e.target.value)}
//                   />
//                   <button onClick={handleSaveEdit}>Save</button>
//                   <button onClick={() => setEditingBoardId(null)}>Cancel</button>
//                 </div>
//               ) : (
//                 <>
//                   <Link to={`/board/${b.id}`} className="board-info">
//                     <h3>{b.name}</h3>
//                     <p>{b.tasks.length} tasks</p>
//                   </Link>

//                   <div className="board-actions">
//                     <FaEdit
//                       className="icon edit-icon"
//                       title="Edit Board"
//                       onClick={() => handleEdit(b)}
//                     />
//                     <FaTrash
//                       className="icon delete-icon"
//                       title="Delete Board"
//                       onClick={() => handleDelete(b.id)}
//                     />
//                   </div>
//                 </>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//       <Footer />
//     </div>
//   );
// }

// export default MyBoards;


import React, { useState } from "react";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import { useSelector, useDispatch } from "react-redux";
import { addBoard, editBoard, deleteBoard } from "../../features/boards/boardsSlice.js";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash } from "react-icons/fa";
import "./MyBoards.css";

function MyBoards() {
  const boards = useSelector((s) => s.boards.boards);
  const user = useSelector((s) => s.auth.user); // CURRENT USER
  const dispatch = useDispatch();
  const [boardName, setBoardName] = useState("");
  const [editingBoardId, setEditingBoardId] = useState(null);
  const [editBoardName, setEditBoardName] = useState("");

  if (!user) return <p>Please log in to view boards</p>;

  const handleAddBoard = () => {
    if (boardName.trim() === "") return;
    dispatch(addBoard({ username: user.username, name: boardName }));
    setBoardName("");
  };

  const handleEdit = (board) => {
    setEditingBoardId(board.id);
    setEditBoardName(board.name);
  };

  const handleSaveEdit = () => {
    if (editBoardName.trim() === "") return;
    dispatch(editBoard({ username: user.username, boardId: editingBoardId, newName: editBoardName }));
    setEditingBoardId(null);
    setEditBoardName("");
  };

  const handleDelete = (boardId) => {
    if (window.confirm("Are you sure you want to delete this board?")) {
      dispatch(deleteBoard({ username: user.username, boardId }));
    }
  };

  return (
    <div className="myboards-page">
      <Navbar />
      <div className="boards-content">
        <h2>My Boards</h2>
        <p className="subtitle">Categorize your tasks</p>
        <div className="add-board">
          <input placeholder="New Board Name" value={boardName} onChange={e => setBoardName(e.target.value)} />
          <button onClick={handleAddBoard}>Add Board</button>
        </div>

        <div className="boards-list">
          {boards.map(b => (
            <div key={b.id} className="board-card">
              {editingBoardId === b.id ? (
                <div className="edit-mode">
                  <input value={editBoardName} onChange={e => setEditBoardName(e.target.value)} />
                  <button onClick={handleSaveEdit}>Save</button>
                  <button onClick={() => setEditingBoardId(null)}>Cancel</button>
                </div>
              ) : (
                <>
                  <Link to={`/board/${b.id}`} className="board-info">
                    <h3>{b.name}</h3>
                    <p>{b.tasks.length} tasks</p>
                  </Link>

                  <div className="board-actions">
                    <FaEdit className="icon edit-icon" title="Edit Board" onClick={() => handleEdit(b)} />
                    <FaTrash className="icon delete-icon" title="Delete Board" onClick={() => handleDelete(b.id)} />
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

export default MyBoards;
