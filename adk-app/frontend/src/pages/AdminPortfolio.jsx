import { useEffect, useState } from "react";
import { getPortfolioItems, createPortfolioItem, deletePortfolioItem } from "../services/api";
import { useAuth } from "../components/AuthContext";

const AdminPortfolio = () => {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const { user } = useAuth();
  
  // Form
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Data Science");
  const [image, setImage] = useState(""); // URL input for MVP
  const [displayOrder, setDisplayOrder] = useState(0);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
        const data = await getPortfolioItems();
        setItems(data);
    } catch (err) {
        console.error(err);
    }
  };

  const handleSubmit = async (e) => {
      e.preventDefault();
      try {
          const newItem = await createPortfolioItem({ 
              title, description, category, image, 
              tags: [], displayOrder: parseInt(displayOrder) 
          }, user.token);
          setItems([...items, newItem]);
          setTitle("");
          setDescription("");
          setImage("");
      } catch (err) {
          setError(err.message);
      }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure?")) return;
    try {
        await deletePortfolioItem(id, user.token);
        setItems(items.filter(i => i._id !== id));
    } catch (err) {
        alert(err.message);
    }
}

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Portfolio CMS</h1>
      
      <div className="bg-white p-6 rounded shadow mb-8 max-w-4xl">
          <h2 className="text-xl font-semibold mb-4">Add Project Item</h2>
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Title</label>
                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Category</label>
                    <select value={category} onChange={e => setCategory(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2">
                        <option>Data Science</option>
                        <option>Development</option>
                    </select>
                  </div>
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea value={description} onChange={e => setDescription(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required></textarea>
              </div>
              <div>
                  <label className="block text-sm font-medium text-gray-700">Image URL</label>
                  <input type="text" value={image} onChange={e => setImage(e.target.value)} placeholder="https://..." className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" required />
              </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700">Order</label>
                  <input type="number" value={displayOrder} onChange={e => setDisplayOrder(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
              </div>
              <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Add Item</button>
          </form>
      </div>

      <h2 className="text-xl font-semibold mb-4">Portfolio Items</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map(item => (
              <div key={item._id} className="bg-white p-4 rounded shadow flex justify-between items-start">
                  <div className="flex items-start space-x-4">
                      <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded" />
                      <div>
                        <h3 className="font-bold">{item.title}</h3>
                        <p className="text-gray-500 text-sm">{item.category}</p>
                      </div>
                  </div>
                  <button onClick={() => handleDelete(item._id)} className="text-red-500 hover:text-red-700 text-sm">Delete</button>
              </div>
          ))}
      </div>
    </div>
  );
};

export default AdminPortfolio;
