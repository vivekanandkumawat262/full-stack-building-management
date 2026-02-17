import { useEffect, useState } from "react";
import {
  createTenantRequest,
  getMyRequests,
} from "../api/tenantRequestApi";

export default function TenantRequests() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);

  // load existing requests
  const fetchRequests = async () => {
    const data = await getMyRequests();
    setRequests(data);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    try {
      const newRequest = await createTenantRequest({
        title,
        description,
      });

      // update UI instantly
      setRequests((prev) => [newRequest, ...prev]);

      setTitle("");
      setDescription("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">

      {/* Create Request Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white text-black p-6 rounded-xl shadow mb-8"
      >
        <h2 className="text-xl font-bold mb-4">
          Create Maintenance Request
        </h2>

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full border p-2 rounded mb-3"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />

        <button
          disabled={loading}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Submitting..." : "Create Request"}
        </button>
      </form>

      {/* Request List */}
      <div className="bg-white p-6 rounded-xl shadow text-black">
        <h2 className="text-xl font-bold mb-4">My Requests</h2>

        {requests.length === 0 ? (
          <p className="text-gray-500">
            No requests created yet.
          </p>
        ) : (
          <ul className="space-y-3">
            {requests.map((req) => (
              <li
                key={req.id}
                className="border p-3 rounded"
              >
                <h3 className="font-semibold">{req.title}</h3>
                <p className="text-sm text-gray-600">
                  {req.description}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
