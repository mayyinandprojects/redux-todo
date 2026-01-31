import { createSlice } from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit";

type FilterState = "all" | "active" | "completed";

const initialState : FilterState = "all";

const filterSlice = createSlice({
    name: "filter",
    initialState,
    reducers:{
        setFilter(state, action: PayloadAction<FilterState>){            return action.payload;

        },
    },
});

export const { setFilter } = filterSlice.actions;
export default filterSlice.reducer;