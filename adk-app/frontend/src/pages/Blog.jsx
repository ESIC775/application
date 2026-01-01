import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBlogPosts } from "../services/api";

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await getBlogPosts();
        setPosts(data.filter(p => p.published)); // Only show published
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <SEO 
        title="Blog & Insights" 
        description="Read our latest thoughts on technology, software architecture, and artificial intelligence."
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Latest Insights
          </h1>
          <p className="mt-4 text-xl text-gray-500">
            Thoughts on technology, data, and software development.
          </p>
        </div>

        {loading ? <p className="text-center">Loading...</p> : (
        <div className="space-y-12">
          {posts.map((post) => (
            <div key={post._id} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                {/* <span className="mx-2">•</span> */}
                {/* <span>{post.readTime}</span> */}
              </div>
              <Link to="#" className="block mt-2">
                <h3 className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
              </Link>
              <p className="mt-3 text-lg text-gray-600">
                {post.summary}
              </p>
              <div className="mt-6 flex items-center">
                <div className="flex-shrink-0">
                  <span className="sr-only">{post.author}</span>
                  <div className="bg-blue-100 rounded-full w-10 h-10 flex items-center justify-center text-blue-600 font-bold">
                      {post.author.charAt(0)}
                  </div>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-gray-900">
                    {post.author}
                  </p>
                </div>
              </div>
            </div>
          ))}
          {posts.length === 0 && <p className="text-center text-gray-500">No posts found.</p>}
        </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
