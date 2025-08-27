import React, { useState } from "react";

const ToDo = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-300">
      <div className="p-6 rounded-xl shadow-md w-full max-w-md bg-slate-700">
        <h2 className="text-2xl font-bold mb-4 text-center text-white">
           ToDo :
        </h2>

        <form onSubmit={handleAddTask} className="flex gap-2 mb-4">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter task"
            className="flex-1 px-3 py-2 border rounded-lg shadow-sm focus:outline-white-1 border-white text-white"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-slate-100 font-semibold cursor-pointer rounded-lg shadow hover:bg-slate-300 transition"
          >
            Add
          </button>
        </form>

        <ul className="space-y-2">
          {tasks.length === 0 ? (
            <p className="text-gray-400 text-center">Add a task...</p>
          ) :(
            tasks.map((t, index) => (
              <li
                key={index}
                className="px-3 py-2 bg-gray-100 rounded-lg shadow-sm border"
              >
                <span className="text-slate-700 font-extrabold mr-2">•</span>{t}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default ToDo;
