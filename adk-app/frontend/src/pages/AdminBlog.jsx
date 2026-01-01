import { useEffect, useState } from "react";
import { getBlogPosts, createBlogPost, deleteBlogPost } from "../services/api";
import { useAuth } from "../components/AuthContext";

const AdminBlog = () => {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");
  const { user } = useAuth();
  
  // Form
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("ADK Team");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
        const data = await getBlogPosts();
        setPosts(data);
    } catch (err) {
        console.error(err);
    }
  };

  const handleSubmit = async (e) => {
      e.preventDefault();
      try {
          // Hardcoded tags/published for MVP
          const newPost = await createBlogPost({ 
              title, summary, content, author, 
              tags: ["General"], published: true 
          }, user.token);
          setPosts([newPost, ...posts]);
          setTitle("");
          setSummary("");
          setContent("");
      } catch (err) {
          setError(err.message);
      }
  };

  const handleDelete = async (id) => {
      if(!window.confirm("Are you sure?")) return;
      try {
          await deleteBlogPost(id, user.token);
          setPosts(posts.filter(p => p._id !== id));
      } catch (err) {
          alert(err.message);
      }
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Blog CMS</h1>
      
      <div className="bg-white p-6 rounded shadow mb-8 max-w-4xl">
          <h2 className="text-xl font-semibold mb-4">Write New Post</h2>
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                  <label className="block text-sm font-medium text-gray-700">Title</label>
                  <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700">Summary</label>
                  <textarea value={summary} onChange={e => setSummary(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required></textarea>
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700">Content (Markdown supported)</label>
                  <textarea value={content} onChange={e => setContent(e.target.value)} className="mt-1 block w-full h-40 border border-gray-300 rounded-md shadow-sm p-2" required></textarea>
              </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700">Author</label>
                  <input type="text" value={author} onChange={e => setAuthor(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
              </div>
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Publish Post</button>
          </form>
      </div>

      <h2 className="text-xl font-semibold mb-4">Recent Posts</h2>
      <div className="space-y-4">
          {posts.map(post => (
              <div key={post._id} className="bg-white p-4 rounded shadow flex justify-between items-center">
                  <div>
                      <h3 className="font-bold text-lg">{post.title}</h3>
                      <p className="text-gray-500 text-sm">{new Date(post.createdAt).toLocaleDateString()}</p>
                  </div>
                  <button onClick={() => handleDelete(post._id)} className="text-red-500 hover:text-red-700 font-medium">Delete</button>
              </div>
          ))}
      </div>
    </div>
  );
};

export default AdminBlog;
