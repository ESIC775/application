import { useEffect, useState } from "react";
import { getProspects, updateProspectStatus } from "../services/api";
import { useAuth } from "../components/AuthContext";

const AdminLeads = () => {
  const [prospects, setProspects] = useState([]);
  const [error, setError] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    const fetchProspects = async () => {
      try {
        const data = await getProspects(user.token);
        setProspects(data);
      } catch (err) {
        setError(err.message);
      }
    };

    if (user && user.isAdmin) {
      fetchProspects();
    }
  }, [user]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateProspectStatus(id, newStatus, user.token);
      setProspects(
        prospects.map((p) =>
          p._id === id ? { ...p, status: newStatus } : p
        )
      );
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Lead Management</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded shadow">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-4 border">Name</th>
              <th className="p-4 border">Email</th>
              <th className="p-4 border">Message</th>
              <th className="p-4 border">Date</th>
              <th className="p-4 border">Status</th>
            </tr>
          </thead>
          <tbody>
            {prospects.map((prospect) => (
              <tr key={prospect._id} className="border-t hover:bg-gray-50">
                <td className="p-4">{prospect.name}</td>
                <td className="p-4">{prospect.email}</td>
                <td className="p-4">{prospect.message}</td>
                <td className="p-4">
                  {new Date(prospect.createdAt).toLocaleDateString()}
                </td>
                <td className="p-4">
                  <select
                    value={prospect.status}
                    onChange={(e) =>
                      handleStatusChange(prospect._id, e.target.value)
                    }
                    className={`p-1 rounded border ${
                      prospect.status === "new"
                        ? "bg-green-100 text-green-800"
                        : prospect.status === "contacted"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminLeads;
