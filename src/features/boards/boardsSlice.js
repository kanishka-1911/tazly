import { createSlice } from "@reduxjs/toolkit";

const getBoardsFromStorage = (username) => {
  return JSON.parse(localStorage.getItem(`boards_${username}`)) || [];
};

const saveBoardsToStorage = (username, boards) => {
  localStorage.setItem(`boards_${username}`, JSON.stringify(boards));
};

const initialState = {
  boards: [],
};

const boardsSlice = createSlice({
  name: "boards",
  initialState,
  reducers: {
    loadBoards: (state, action) => {
      const username = action.payload;
      state.boards = getBoardsFromStorage(username);
    },
    logoutBoards: (state) => {
    state.boards = [];
  },
    addBoard: (state, action) => {
      const { username, name } = action.payload;
      const newBoard = { id: Date.now().toString(), name, tasks: [] };
      state.boards.push(newBoard);
      saveBoardsToStorage(username, state.boards);
    },
    editBoard: (state, action) => {
      const { username, boardId, newName } = action.payload;
      const board = state.boards.find((b) => b.id === boardId);
      if (board) {
        board.name = newName;
        saveBoardsToStorage(username, state.boards);
      }
    },
    deleteBoard: (state, action) => {
      const { username, boardId } = action.payload;
      state.boards = state.boards.filter((b) => b.id !== boardId);
      saveBoardsToStorage(username, state.boards);
    },
    addTask: (state, action) => {
      const { username, boardId, text, deadline } = action.payload;
      const board = state.boards.find((b) => b.id === boardId);
      if (board) {
        board.tasks.push({ id: Date.now().toString(), text, deadline, completed: false });
        saveBoardsToStorage(username, state.boards);
      }
    },
toggleTask: (state, action) => {
  const { username, boardId, taskId } = action.payload;
  const board = state.boards.find((b) => b.id === boardId);
  if (board) {
    const task = board.tasks.find((t) => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
      task.completedAt = task.completed ? new Date().toISOString() : null;
      saveBoardsToStorage(username, state.boards);
    }
  }
},

    editTask: (state, action) => {
      const { username, boardId, taskId, newText, newDeadline } = action.payload;
      const board = state.boards.find((b) => b.id === boardId);
      if (board) {
        const task = board.tasks.find((t) => t.id === taskId);
        if (task) {
          task.text = newText;
          task.deadline = newDeadline;
          saveBoardsToStorage(username, state.boards);
        }
      }
    },
    deleteTask: (state, action) => {
      const { username, boardId, taskId } = action.payload;
      const board = state.boards.find((b) => b.id === boardId);
      if (board) {
        board.tasks = board.tasks.filter((t) => t.id !== taskId);
        saveBoardsToStorage(username, state.boards);
      }
    },
  },
});

export const {
  loadBoards,
  addBoard,
  editBoard,
  deleteBoard,
  addTask,
  toggleTask,
  editTask,
  deleteTask,
  logoutBoards,
} = boardsSlice.actions;

export default boardsSlice.reducer;
