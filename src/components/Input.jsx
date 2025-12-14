import { useRef } from "react";

const Input = ({ TodoList, HandleShow }) => {
  const text = useRef("");
  const date = useRef("");

  const HandleSubmit = (e) => {
    e.preventDefault();
    const TodoData = {
      text: text.current.value,
      date: date.current.value,
    };

    if(TodoData.text=="" || TodoData.date==""){
        alert("Please fill all fields before submitting");
         return;
    }

    const NewTodoList = [...TodoList, TodoData];
    HandleShow(NewTodoList);

    text.current.value = "";
    date.current.value = "";
  };

  return (
  

    <form
      onSubmit={HandleSubmit}
      className="flex flex-col gap-4 bg-white/10 backdrop-blur-md p-5 rounded-xl border border-white/20 shadow-lg"
    >
      <input
        ref={text}
        type="text"
        placeholder="Enter todo..."
        className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 
                   focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
      />

      <input
        ref={date}
        type="date"
        className="w-full px-4 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 
                   focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
      />

      <button
        type="submit"
        className="w-full py-2 rounded-lg bg-blue-500/80 text-white font-semibold 
                   hover:bg-blue-600 transition-all shadow-md"
      >
        Add Todo
      </button>
    </form>
    
  );
};

export default Input;