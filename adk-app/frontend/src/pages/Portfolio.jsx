import { useEffect, useState } from "react";
import { getPortfolioItems } from "../services/api";

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getPortfolioItems();
        setProjects(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <div className="bg-white min-h-screen py-16">
      <SEO 
        title="Portfolio" 
        description="Check out our latest projects and case studies in web development and data analysis."
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Our Work
          </h1>
          <p className="mt-4 text-xl text-gray-500">
            A selection of projects that demonstrate our capabilities and results.
          </p>
        </div>

        {loading ? <p className="text-center">Loading...</p> : (
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-2">
          {projects.map((project, index) => (
            <div key={project._id} className="group relative bg-gray-50 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-w-3 aspect-h-2 bg-gray-200 h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-blue-600 uppercase tracking-wider">
                    {project.category}
                    </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {project.description}
                </p>
                {/* <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full">
                      {tag}
                    </span>
                  ))}
                </div> */}
              </div>
            </div>
          ))}
        </div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
