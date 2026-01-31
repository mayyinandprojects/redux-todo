// src\features\todos\todoSlice.ts

import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

type TodosState = {
  items: Todo[];
};

const initialState: TodosState = {
  items: [],
};

//The slice defines the shape of the slice’s state, and the reducers must obey that shape
const todosSlice = createSlice({
  name: "todos",
  initialState,
  //The reducers that are allowed to change it eg
  //   reducers: {
  //   addTodo(state, action) { ... },
  //   toggleTodo(state, action) { ... },
  // }
  reducers: {
    addTodo(state, action: PayloadAction<string>) {
      state.items.push({
        id: Date.now(),
        text: action.payload,
        completed: false,
      });
    },
    toggleTodo(state, action: PayloadAction<number>) {
      const todo = state.items.find((t) => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },
  },
});

export const { addTodo, toggleTodo } = todosSlice.actions;
export default todosSlice.reducer;



// A slice is a fenced-off piece of state.
// Types define the fence.
// Reducers are tools allowed inside the fence.