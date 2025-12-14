const ShowTodo = ({ TodoList, onDelete }) => {
  return (
    <div className="w-full flex flex-col  gap-4 mt-4">
      {TodoList.map(({ text, date }, index) => (
        <div
          key={index}
          className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-md hover:shadow-lg transition-all duration-300 flex justify-between items-start"
        >
          <div>
            <p className="text-lg font-semibold text-white">{text}</p>
            <p className="text-sm text-gray-300 mt-1">{date}</p>
          </div>

          <button
            onClick={() => onDelete(index)}
            className="px-3 py-1 text-sm font-medium rounded-lg bg-red-500/20 text-red-300 border border-red-500/30 hover:bg-red-500/30 hover:text-red-200 transition-all duration-200"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default ShowTodo;