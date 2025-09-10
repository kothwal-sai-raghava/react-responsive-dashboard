import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  metrics: [
    { title: "Earnings", value: "$350.4" },
    { title: "Spend this Month", value: "$682.5" },
    { title: "Sales", value: "$574.34" },
    { title: "Balance", value: "$1000" },
  ],
  lineData: [
    { name: "Oct", value: 400 },
    { name: "Nov", value: 300 },
    { name: "Dec", value: 500 },
    { name: "Jan", value: 200 },
    { name: "Feb", value: 600 },
  ],
  barData: [
    { name: "Mon", sales: 400 },
    { name: "Tue", sales: 300 },
    { name: "Wed", sales: 500 },
    { name: "Thu", sales: 200 },
    { name: "Fri", sales: 600 },
  ],
  pieData: [
    { name: "Male", value: 55 },
    { name: "Female", value: 35 },
    { name: "Other", value: 10 },
  ],
  tasks: [
    { id: 1, text: "Finish dashboard", done: true },
    { id: 2, text: "Update charts", done: false },
    { id: 3, text: "Fix table bugs", done: false },
  ],
  team: [
    { id: 1, name: "Alice", role: "Designer" },
    { id: 2, name: "Bob", role: "Developer" },
    { id: 3, name: "Charlie", role: "Manager" },
  ],
};

const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {},
});

export default dataSlice.reducer;
