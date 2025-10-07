import { EditTodoPayload, Todo, TodoState } from "@/types/todo";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState:TodoState={
  todos:[
    {
      id:1,
      text:'Learn TypeScript',
      completed:false,
      createdAt:new Date().toISOString()
    },
    {
      id:2,
      text:'Build a Redux App',
      completed:true,
      createdAt:new Date().toISOString()
    },
    {
      id:3,
      text:'Write Tests',
      completed:false,
      createdAt:new Date().toISOString()
    },
  ],
  filter:"all",
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    // নতুন Todo add করা
    addTodo: (state, action: PayloadAction<string>) => {
      const newTodo: Todo = {
        id: Date.now(),
        text: action.payload,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      state.todos.unshift(newTodo); // নতুন todo সবার উপরে যোগ হবে
    },

    // Todo delete করা
    deleteTodo: (state, action: PayloadAction<number>) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },

    // Todo complete/incomplete toggle
    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.todos.find((todo) => todo.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },

    // Todo edit করা
    editTodo: (state, action: PayloadAction<EditTodoPayload>) => {
      const todo = state.todos.find((todo) => todo.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text;
      }
    },

    // Filter set করা
    setFilter: (state, action: PayloadAction<'all' | 'active' | 'completed'>) => {
      state.filter = action.payload;
    },

    // সব completed todos clear করা
    clearCompleted: (state) => {
      state.todos = state.todos.filter((todo) => !todo.completed);
    },

    // সব todos complete করা
    completeAll: (state) => {
      const allCompleted = state.todos.every((todo) => todo.completed);
      state.todos.forEach((todo) => {
        todo.completed = !allCompleted;
      });
    },
  },
});

// Actions export
export const {
  addTodo,
  deleteTodo,
  toggleTodo,
  editTodo,
  setFilter,
  clearCompleted,
  completeAll,
} = todoSlice.actions;

// Reducer export
export default todoSlice.reducer;