import { Link } from "react-router-dom";
import './App.css';

function App() {
  return (
    <div className="flex flex-col items-center mt-10">
      <h1 className="text-4xl font-bold mb-6">User Management System</h1>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/register" className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600 transition">
          Register
        </Link>
        <Link to="/login" className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600 transition">
          Login
        </Link>
        
      </div>
    </div>
  );
}

export default App;
