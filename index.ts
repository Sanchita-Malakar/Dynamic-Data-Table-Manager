import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define row type
interface Row {
  name: string;
  email: string;
  age: number;
  role: string;
}

// Table slice
const tableSlice = createSlice({
  name: "table",
  initialState: {
    data: [
      { name: "Sanchita", email: "sanchitamalakar873@gmail.com", age: 20, role: "Developer" },
      { name: "Anit", email: "anitbiswas7076@gmail.com", age: 24, role: "Designer" },
      { name: "Rahul", email: "rahul@example.com", age: 26, role: "Manager" },
      { name: "Priya", email: "priya@example.com", age: 22, role: "Tester" },
      { name: "Amit", email: "amit@example.com", age: 28, role: "Developer" },
      { name: "Neha", email: "neha@example.com", age: 23, role: "Designer" },
    ] as Row[],
  },
  reducers: {
    setData(state, action: PayloadAction<Row[]>) {
      state.data = action.payload;
    },
    clearData(state) {
      state.data = [];
    },
  },
});

export const { setData, clearData } = tableSlice.actions;

// Configure store
export const store = configureStore({
  reducer: {
    table: tableSlice.reducer,
  },
});

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
