import { useEffect, useState } from "react";
import { getUsers, createUser } from "../services/api";
import { useAuth } from "../components/AuthContext";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user: currentUser } = useAuth();
  
  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers(currentUser.token);
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (currentUser) {
      fetchUsers();
    }
  }, [currentUser]);

  const handleSubmit = async (e) => {
      e.preventDefault();
      try {
          const newUser = await createUser({ name, email, password, isAdmin }, currentUser.token);
          setUsers([...users, newUser]);
          setName("");
          setEmail("");
          setPassword("");
          setIsAdmin(false);
      } catch (err) {
          setError(err.message);
      }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">User Management</h1>
      
      {/* Create User Form */}
      <div className="bg-white p-6 rounded shadow mb-8 max-w-2xl">
          <h2 className="text-xl font-semibold mb-4">Create New User (Client)</h2>
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <input type="text" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700">Password</label>
                  <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700">Role</label>
                  <select 
                    value={isAdmin ? "admin" : "client"} 
                    onChange={e => setIsAdmin(e.target.value === "admin")} 
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                  >
                      <option value="client">Client</option>
                      <option value="admin">Admin</option>
                  </select>
              </div>
              <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Create User</button>
          </form>
      </div>

      {/* Users List */}
      <h2 className="text-xl font-semibold mb-4">All Users</h2>
      {loading ? ( <p>Loading...</p> ) : (
        <div className="overflow-x-auto">
            <table className="min-w-full bg-white border rounded shadow">
            <thead>
                <tr className="bg-gray-100 text-left">
                <th className="p-4 border">Name</th>
                <th className="p-4 border">Email</th>
                <th className="p-4 border">Role</th>
                <th className="p-4 border">ID</th>
                </tr>
            </thead>
            <tbody>
                {users.map((u) => (
                <tr key={u._id} className="border-t hover:bg-gray-50">
                    <td className="p-4 font-medium">{u.name}</td>
                    <td className="p-4">{u.email}</td>
                    <td className="p-4">
                        <span className={`px-2 py-1 rounded text-xs text-white ${u.isAdmin ? 'bg-purple-500' : 'bg-blue-500'}`}>
                            {u.isAdmin ? 'Admin' : 'Client'}
                        </span>
                    </td>
                    <td className="p-4 text-gray-500 text-sm">{u._id}</td>
                </tr>
                ))}
            </tbody>
            </table>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
