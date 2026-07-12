import { createSlice } from "@reduxjs/toolkit";
//step 1: create slice
//state of my app
const initialState = {
  //list of todos is data
  data: [],
  //index of todo to be updated
  editIndex: null,
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  //actual logic of todo app
  reducers: {
    addTask: (state, action) => {
      //guard consition to check if value is empty or not
      if (!action.payload) return;
      //add new obj in array with task and value
      state.data.push({ task: action.payload, value: 0 });
    },

    deleteTask: (state, action) => {
      // _ (placeolder for value), i (index)
      state.data = state.data.filter((_, i) => i !== action.payload);
    },

    //set index of todo to be updated in editIndex state
    setEditIndex: (state, action) => {
      state.editIndex = action.payload;
    },


    updateTask: (state, action) => {
      //obj destructuring to get index and newTask from action.payload
      const { index, newTask } = action.payload;
      state.data[index].task = newTask;
      state.editIndex = null;
    },

    increment: (state, action) => {
      state.data[action.payload].value++;
    },

    decrement: (state, action) => {
      state.data[action.payload].value--; // negative allowed
    },

    resetValues: (state) => {
      //map --> loop through data array and return new array with value reset to 0
      state.data = state.data.map(item => ({
        ...item,
        value: 0,
      }));
    },
  },
});

export const {
  addTask,
  deleteTask,
  setEditIndex,
  updateTask,
  increment,
  decrement,
  resetValues,
} = todoSlice.actions;

export default todoSlice.reducer;