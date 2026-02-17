import { useEffect, useState } from "react";
import { getAllRequests } from "../api/adminRequestApi";
import { convertRequestToTask } from "../api/adminRequestApi";

export default function AdminRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    try {
      const data = await getAllRequests();
      setRequests(data);
    } finally {
      setLoading(false);
    }
  };

  const handleConvert = async (requestId) => {
    try {
      await convertRequestToTask(requestId, 1); // project id for now

      // update UI instantly
      setRequests((prev) =>
        prev.map((r) =>
          r.id === requestId ? { ...r, status: "converted" } : r,
        ),
      );
    } catch (err) {
      alert("Conversion failed");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6">Tenant Requests</h2>

      {loading ? (
        <p>Loading...</p>
      ) : requests.length === 0 ? (
        <p className="text-gray-500">No requests found</p>
      ) : (
        <ul className="space-y-4">
          {requests.map((req) => (
            <li key={req.id} className="border rounded-lg p-4 shadow-sm">
              <h3 className="font-semibold text-lg">{req.title}</h3>

              <p className="text-gray-600">{req.description}</p>

              <div className="mt-3 flex gap-3">
                <button className="bg-blue-600 text-white px-3 py-1 rounded">
                  Assign Technician
                </button>

                <button
                  disabled={req.status === "converted"}
                  onClick={() => handleConvert(req.id)}
                  className={`px-3 py-1 rounded text-white ${
                    req.status === "converted"
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-green-600"
                  }`}
                >
                  {req.status === "converted" ? "Converted" : "Convert to Task"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
