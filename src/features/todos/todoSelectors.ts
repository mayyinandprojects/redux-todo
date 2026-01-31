// src\features\todos\todoSelectors.ts

//This file defines how to read and derive data from the Redux store
import type { RootState } from "../../app/store";
export const selectTodos = (state: RootState) => state.todos.items;

export const selectFilter = (state: RootState) => state.filter;

export const selectVisibleTodos = (state: RootState) => {
  const todos = selectTodos(state);
  const filter = selectFilter(state);

  if (filter === "active") {
    return todos.filter((todo) => !todo.completed);
  }

  if (filter === "completed") {
    return todos.filter((todo) => todo.completed);
  }

  return todos;
};
