// src/pages/user/UserDashboard.jsx
import { useEffect, useState } from "react";
import api from "../api/apiClient";
import { useAuth } from "../auth/AuthContext";

export default function UserDashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await api.get("/admin/users");
      const me = res.data.find((u) => u.id === user.id);
      setTasks(me?.assigned_tasks || []);
    };
    load();
  }, [user.id]);

  const pending = tasks.filter((t) => t.status === "pending").length;
  const progress = tasks.filter((t) => t.status === "in-progress").length;
  const completed = tasks.filter((t) => t.status === "completed").length;

  return (
    <div>
      <h1 className="text-2xl  font-bold mb-6">👋 Welcome,ss {user.name}</h1>

      <div className="grid grid-cols-3 gap-4">
        <Card title="Pending" value={pending} />
        <Card title="In Progress" value={progress} />
        <Card title="Completed" value={completed} />
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white rounded-lg shadow p-5">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  );
}
