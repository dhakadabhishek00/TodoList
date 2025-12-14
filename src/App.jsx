import { useState } from 'react';
import './App.css';
import Input from './components/Input';
import ShowTodo from './components/ShowTodo';

function App() {
  // localStorage.clear();
  const [TodoList, SetTodoList] = useState(()=>{
    return JSON.parse(localStorage.getItem("todo")) || [] });

  const HandleShow = (NewTodoList) => {
     localStorage.setItem("todo",JSON.stringify(NewTodoList))
    SetTodoList(NewTodoList); 
  };

  const onDelete = (index) => {
    const NewTodoList = TodoList.filter((_, i) => i !== index);
     localStorage.setItem("todo",JSON.stringify(NewTodoList))
    SetTodoList(NewTodoList);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start bg-gradient-to-br from-gray-900 via-gray-800 to-black p-6">

      <div className="w-full max-w-xl mt-10 p-6 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
        <h1 className="text-3xl font-bold text-white text-center mb-6 tracking-wide">
          ✅ Todo Manager
        </h1>

        <Input HandleShow={HandleShow} TodoList={TodoList} />

        <div className="mt-6">
          <ShowTodo TodoList={TodoList} onDelete={onDelete} />
        </div>
      </div>

    </div>
  );
}

export default App;