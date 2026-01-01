import { useEffect, useState } from "react";
import { createProject, getProjects, getUsers, updateProject } from "../services/api"; // Added updateProject
import { useAuth } from "../components/AuthContext";

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const { user } = useAuth();
  
  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [clientId, setClientId] = useState("");
  const [deadline, setDeadline] = useState("");
  const [status, setStatus] = useState("pending"); // New for edit
  
  const [editingProject, setEditingProject] = useState(null); // Track edit mode

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    if (!user || !user.isAdmin) return;
    try {
      const [projectsData, usersData] = await Promise.all([
          getProjects(user.token),
          getUsers(user.token)
      ]);
      setProjects(projectsData);
      setUsers(usersData);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSubmit = async (e) => {
      e.preventDefault();
      try {
          if (editingProject) {
              // Update existing
              const updated = await updateProject(editingProject._id, {
                  title, description, status, deadline
              }, user.token);
              
              setProjects(projects.map(p => p._id === updated._id ? updated : p));
              setEditingProject(null);
          } else {
              // Create new
              const newProject = await createProject({ 
                  title, description, client: clientId, deadline 
              }, user.token);
              setProjects([...projects, newProject]);
          }
          
          resetForm();
      } catch (err) {
          setError(err.message);
      }
  }

  const handleEdit = (project) => {
      setEditingProject(project);
      setTitle(project.title);
      setDescription(project.description);
      setClientId(project.client?._id || project.client); // Handle populated or raw ID
      setDeadline(project.deadline ? new Date(project.deadline).toISOString().split('T')[0] : "");
      setStatus(project.status);
  }

  const resetForm = () => {
      setEditingProject(null);
      setTitle("");
      setDescription("");
      setClientId("");
      setDeadline("");
      setStatus("pending");
      setError("");
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Project Management</h1>
      
      {/* Form */}
      <div className="bg-white p-6 rounded shadow mb-8 max-w-2xl">
          <h2 className="text-xl font-semibold mb-4">
              {editingProject ? `Edit Project: ${title}` : "Create New Project"}
          </h2>
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                  <label className="block text-sm font-medium text-gray-700">Client</label>
                  <select 
                    value={clientId} 
                    onChange={e => setClientId(e.target.value)} 
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" 
                    required
                    disabled={!!editingProject} // Disable client change on edit for simplicity
                  >
                      <option value="">Select a client...</option>
                      {users.filter(u => !u.isAdmin).map(u => (
                          <option key={u._id} value={u._id}>
                              {u.name} ({u.email})
                          </option>
                      ))}
                  </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Project Title</label>
                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Deadline</label>
                    <input type="date" value={deadline} onChange={e => setDeadline(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                </div>
              </div>
              
              {editingProject && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Status</label>
                    <select value={status} onChange={e => setStatus(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
              )}

              <div>
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea value={description} onChange={e => setDescription(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"></textarea>
              </div>
              
              <div className="flex gap-2">
                <button type="submit" className={`text-white px-4 py-2 rounded ${editingProject ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700'}`}>
                    {editingProject ? "Update Project" : "Create Project"}
                </button>
                {editingProject && (
                    <button type="button" onClick={resetForm} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
                        Cancel
                    </button>
                )}
              </div>
          </form>
      </div>

      {/* Projects List */}
      <h2 className="text-xl font-semibold mb-4">All Projects</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border rounded shadow">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-4 border">Title</th>
              <th className="p-4 border">Client</th>
              <th className="p-4 border">Status</th>
              <th className="p-4 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project._id} className="border-t hover:bg-gray-50">
                <td className="p-4 font-medium">{project.title}</td>
                <td className="p-4">{project.client?.name || 'N/A'}</td>
                <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs text-white ${
                        project.status === 'completed' ? 'bg-green-500' : 
                        project.status === 'in_progress' ? 'bg-blue-500' : 'bg-yellow-500'
                    }`}>
                        {project.status}
                    </span>
                </td>
                <td className="p-4">
                  <button onClick={() => handleEdit(project)} className="text-blue-600 hover:underline">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProjects;
