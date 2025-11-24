import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, toggelTodo, deleteTodo, updateTodo } from "../redux/todoSlice";

export default function Todo() {
  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);

  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.Todo.tasks);

  const handleAddOrUpdate = () => {
    if (task.trim() === "") return;

    if (editId === null) {
      dispatch(addTodo(task));
    } else {
      dispatch(updateTodo({ id: editId, newText: task }));
      setEditId(null);
    }

    setTask("");
  };

  return (
    <>
      <div className="w-full min-h-screen mx-auto bg-white shadow-2xl rounded-2xl mt-5 p-6">

        {/* Heading */}
        <h1 className="text-center mb-6 font-semibold text-3xl">Redux Todo App</h1>

        {/* Input + Button */}
        <div className="w-full flex justify-center mb-6">
          <div className="flex items-center gap-3 w-[50%]">
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Enter a Task"
              className="flex-grow px-3 py-2 shadow-lg border-2 border-black/50 rounded-lg"
            />

            <button
              className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-lg cursor-pointer"
              onClick={handleAddOrUpdate}
            >
              {editId === null ? "Add" : "Update"}
            </button>
          </div>
        </div>

        {/* Todo List */}
        <ul className="space-y-3 p-4 w-[60%] mx-auto">
          {tasks.map((todo) => (
            <li
              key={todo.id}
              className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded-lg"
            >
              <div className="flex items-center gap-3">
                {/* Checkbox */}
                <input
                  type="checkbox"
                  checked={!!todo.completed}
                  onChange={() => dispatch(toggelTodo(todo.id))}
                  className="w-5 h-5 cursor-pointer"
                />

                {/* Text */}
                <span
                  className={`${todo.completed ? "line-through text-gray-500" : ""}`}
                >
                  {todo.text}
                </span>
              </div>

              <div className="flex gap-4">
                {/* Edit Button */}
                <button
                  onClick={() => {
                    setEditId(todo.id);
                    setTask(todo.text);
                  }}
                  className="text-blue-600 font-semibold hover:scale-110 transition"
                >
                  ✎
                </button>

                {/* Delete Button */}
                <button
                  onClick={() => dispatch(deleteTodo(todo.id))}
                  className="text-red-600 font-semibold hover:scale-110 transition"
                >
                  ✖
                </button>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </>
  );
}
