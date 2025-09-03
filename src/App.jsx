import { useEffect, useState } from 'react';
import axios from 'axios';
const App = () => {
  const [comments, setComments] = useState([]);
  const fetchData = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/comments');
      setComments(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-r from-green-100 via-blue-100 to-purple-100 p-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">Comments Showcase</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {comments.slice(0, 20).map(comment => (
          <div key={comment.id} className="bg-white rounded-2xl shadow-xl p-6 hover:scale-105 transition transform duration-300 border-t-4 border-blue-400">
            <h2 className="text-2xl font-bold text-gray-800 mb-3">{comment.name}</h2>
            <p className="text-gray-600 italic mb-4">{comment.email}</p>
            <p className="text-gray-700 leading-relaxed">{comment.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default App;









