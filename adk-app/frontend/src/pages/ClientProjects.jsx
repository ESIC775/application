import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../services/api";
import { useAuth } from "../components/AuthContext";

const ClientProjects = () => {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  const { user } = useAuth();

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects(user.token);
        setProjects(data);
      } catch (err) {
        setError(err.message);
      }
    };

    if (user) {
      fetchProjects();
    }
  }, [user]);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">My Projects</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      
      {projects.length === 0 ? (
        <p className="text-gray-600">No projects found.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              to={`/projects/${project._id}`}
              key={project._id}
              className="block bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-between items-start">
                <h2 className="text-xl font-semibold mb-2 text-gray-800">
                  {project.title}
                </h2>
                <span
                  className={`px-2 py-1 rounded text-xs font-semibold ${
                    project.status === "completed"
                      ? "bg-green-100 text-green-800"
                      : project.status === "in_progress"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {project.status.replace("_", " ")}
                </span>
              </div>
              <p className="text-gray-600 mb-4 line-clamp-2">
                {project.description}
              </p>
              <div className="text-sm text-gray-500">
                Created on {new Date(project.createdAt).toLocaleDateString()}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClientProjects;
