import axios from "axios";
import React from "react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) navigate("/");
    fetchProfile();
    fetchTasks();
  }, []);

  const fetchProfile = async () => {
    const res = await axios.get(
      "http://127.0.0.1:5000/api/auth/profile",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setUser(res.data);
  };

  const fetchTasks = async () => {
    const res = await axios.get(
      "http://127.0.0.1:5000/api/tasks",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title.trim()) return;
    const res = await axios.post(
      "http://127.0.0.1:5000/api/tasks",
      { title },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setTasks([res.data, ...tasks]);
    setTitle("");
  };

  const deleteTask = async (id) => {
    await axios.delete(
      `http://127.0.0.1:5000/api/tasks/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setTasks(tasks.filter((t) => t._id !== id));
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  const initials = user?.email?.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-6">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
              {initials}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                Welcome back 👋
              </h2>
              <p className="text-sm text-gray-500">{user?.email}</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Left: Task Stats */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-sm font-semibold text-gray-500 mb-2">
              TASK OVERVIEW
            </h3>
            <p className="text-3xl font-bold text-gray-800">
              {tasks.length}
            </p>
            <p className="text-sm text-gray-400">Total Tasks</p>
          </div>

          {/* Right: Tasks */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow p-6">
            <h1 className="text-xl font-bold mb-4">Your Tasks</h1>

            {/* Add Task */}
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                placeholder="What do you want to work on?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <button
                onClick={addTask}
                className="bg-blue-600 text-white px-5 rounded-lg hover:bg-blue-700 transition"
              >
                Add
              </button>
            </div>

            {/* Search */}
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full mb-4 border rounded-lg px-3 py-2"
            />

            {/* Task List */}
            <div className="space-y-2 max-h-[320px] overflow-y-auto">
              {filteredTasks.length === 0 ? (
                <div className="text-center text-gray-400 py-10">
                  No tasks yet 🚀
                </div>
              ) : (
                filteredTasks.map((task) => (
                  <div
                    key={task._id}
                    className="flex justify-between items-center bg-slate-50 border rounded-lg px-4 py-3 hover:shadow transition"
                  >
                    <span className="text-gray-700">{task.title}</span>
                    <button
                      onClick={() => deleteTask(task._id)}
                      className="text-red-500 text-sm hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
