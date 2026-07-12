import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addTask, resetValues } from "../app/todoSlice";

function NavBar() {
  const [task, setTask] = useState("");
  const [time, setTime] = useState(new Date());
  const dispatch = useDispatch();

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const onSave = () => {
    if (!task) return;
    dispatch(addTask(task));
    setTask("");
  };

  return (
    <div className="py-2 px-4 w-full h-[66px] flex bg-[#F8F9FA] justify-between flex-wrap items-center">
      
      <div className="flex gap-4 items-center justify-center">
        <span className="text-base mt-0 mb-4 mr-1">Enter Task </span>

        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Task Name"
          className="
            w-[207px]
            h-[38px]
            border
            border-[#ced4da]
            bg-white 
            rounded-md
            text-black
            text-base
            placeholder-gray-500
            px-3
            mt-0 mb-4 
            py-2.5
            transition-all
            duration-200
            outline-none 
            focus:border-4
            focus:border-[#bad9fb]
            ml-28
            
          "        />

        <button onClick={onSave}
            className="
          bg-[#007bff]
          border-[#007bff]
          inline-block
          font-normal
          text-center
          whitespace-nowrap
          align-middle
          select-none
          border
          border-transparent
          text-white
          px-3 py-1.5
          mt-0 mb-4
          text-base
          leading-6
          rounded
          hover:bg-[#0067d5]
          transition-all
          duration-150
          focus:outline-none
          focus:border-2
          focus:border-[#80b3ea]
          active:bg-[#004080]
          ">
          Add Task
        </button>

        <button
          onClick={() => dispatch(resetValues())}
            className="bg-[#dc3545] text-white px-2 py-1.5 rounded w-[173.78px] h-[31px] ml-[80px] mt-0 mb-2 hover:bg-[#c82333] transition-all duration-150 outline-none focus:ring-2 focus:ring-[#f5b7b1] active:bg-[#a71d2a] text-xs flex items-center justify-center whitespace-nowrap"
        >
          Reset Number of Persons
        </button>
      </div>

      <div   className="
            w-[341.77px]
            h-[50px]
            text-3xl 
            bg-[#d32f2f] 
            text-white 
            font-bold 
            px-2.5
            py-2.5 
            mb-2 mt-0
            inline-block 
            leading-none 
            text-start
            whitespace-nowrap 
            align-baseline 
            rounded">
        {time.toLocaleString()}
      </div>
    </div>
  );
}

export default NavBar;