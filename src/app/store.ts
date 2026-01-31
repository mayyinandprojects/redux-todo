import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "../features/todos/todoSlice";
import filterReducer from "../features/filter/filterSlice";

export const store = configureStore({
    reducer:{        
        todos: todosReducer, //The todos slice of state is managed by todosReducer from todoSlice.
        filter: filterReducer,
    },
});

//These types help Typescript understand Redux
//Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {todos: todosReducer} or whatever else is declared
export type AppDispatch = typeof store.dispatch;


//further reading: https://redux-toolkit.js.org/tutorials/typescript#define-root-state-and-dispatch-types

/*
- configureStore creates the global store
- todos is a slice of state
- The global state will look like:, which redux calls it a slice of state
{
  todos: ...
}
  - A slice = a section of your global state + the functions that change it. 
  - Slice name: todos, user, settings, cart, posts
  - Slice state: { items: [...] }
  - Slice reducers: things like addTodo, toggleTodo

  What are reducers? 
  - Basically, Reducer = a function that updates the state.

  🔥 Easiest analogy 

Imagine your app is a restaurant.

- The store
The kitchen. Holds all the ingredients (state).

- The state
The actual ingredients (todos, user info, etc.).

- The reducers
Cooks. They define HOW the ingredients can be changed.

- The actions
Order tickets (“add a pizza”, “toggle todo”).

- The dispatch
The waiter delivering the order to the kitchen.

- The components
Customers eating the final dishes.
*/