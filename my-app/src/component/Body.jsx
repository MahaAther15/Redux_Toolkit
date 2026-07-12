import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  deleteTask,
  setEditIndex,
  updateTask,
  increment,
  decrement,
} from "../app/todoSlice";

function Body() {
  const { data, editIndex } = useSelector((state) => state.todo);
  const dispatch = useDispatch();

  const [editValue, setEditValue] = useState("");
  const [error, setError] = useState("");


  return (
    <div>
      {data.map((item, index) => (
        <div key={index} style={{ marginBottom: "10px" }}>

          <button onClick={() => dispatch(increment(index))} className="bg-[#6C757D] w-[27.58px] h-[31px] rounded m-0 text-white  transition-all duration-200 outline-none focus:ring-4 focus:ring-[#b6babe]">+</button>
          <button onClick={() => dispatch(decrement(index))} className="bg-[#6C757D] w-[23.61px] h-[31px] rounded m-0 text-white  transition-all duration-200 outline-none focus:ring-4 focus:ring-[#b6babe]">-</button>

          <span className={`inline-block w-[100px] text-center h-[18px] m-[8px] px-[4.8px] rounded text-[12px] font-bold ${
              item.value == 0 ? 'bg-[#FFC107] text-[#212529]' : 'bg-[#007bff] text-white'
            }`}>
              Persons {item.value == 0 ? 'Zero' : item.value}
            </span>

          {editIndex === index ? (
            <>
              <input
                //text in input box is editValue and onChange setEditValue to new value and clear error if user types something
              value={editValue}
              onChange={(e) => {
                setEditValue(e.target.value);
                if (e.target.value.trim() !== "") {
                  setError(""); // clear error when user types
                }
              }}
              className={`w-[500px] h-[30px] border px-1 ${
                error ? "border-red-500" : "border-black"
              }`}
            />

            {error && (
              <p className="text-red-500 text-sm mt-1 inline-block">{error}</p>
            )}

            <button
              onClick={() => {
                if (editValue.trim() === "") {
                  setError("Task Required!");
                  return;
                }

                dispatch(updateTask({ index, newTask: editValue }));
                setError("");
              }}
              className="bg-[#17a2b8] w-[45.09px] h-[31px] text-[#FFFFFF] m-[8px] py-[4px] px-[8px] rounded transition-all duration-200 outline-none hover:bg-[#138496] focus:ring-4 focus:ring-[#8bd0db]"
            >
              save
            </button>
          </>
          ) : (
            <>
              <span>{item.task}</span>
              <button
                onClick={() => {
                  dispatch(setEditIndex(index));
                  setEditValue(item.task);
                }}
                 className="w-[41.7px] h-[31px] bg-[#17A2B8] text-white m-[8px] py-[4px] px[8px] rounded transition-all duration-200 outline-none hover:bg-[#138496] focus:ring-4 focus:ring-[#8bd0db]">
                edit
              </button>
            </>
          )}

          <button onClick={() => dispatch(deleteTask(index))}
            className="bg-[#DC3545] m-[8px] px-[8px] py-[4px] text-white rounded hover:bg-[#c82333] transition-all duration-200 outline-none  focus:ring-4 focus:ring-[#aa3e49]">
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Body;