import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Row {
  name: string;
  email: string;
  age: number;
  role: string;
}

interface TableState {
  data: Row[];
}

const initialState: TableState = {
  data: [
    { name: "Sanchita", email: "sanchitamalakar873@gmail.com", age: 20, role: "Developer" },
    { name: "Anit", email: "anitbiswas7076@gmail.com", age: 24, role: "Designer" },
  ],
};

const tableSlice = createSlice({
  name: "table",
  initialState,
  reducers: {
    setData(state, action: PayloadAction<Row[]>) {
      state.data = action.payload;
    },
  },
});

export const { setData } = tableSlice.actions;
export default tableSlice.reducer;


