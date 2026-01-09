import { useEffect, useState } from "react";
import api from "../api/axios";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await api.get("/users?page=1");
      setUsers(res.data.data);
    } catch (err) {
      setError("Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <Navbar />
      <div className="p-6">
        <h2 className="text-xl font-semibold mb-4">Users List</h2>

        {loading && <Loader />}

        {error && (
          <div className="text-red-500">
            {error}
            <button
              onClick={fetchUsers}
              className="ml-3 text-blue-600 underline"
            >
              Retry
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="border p-4 rounded shadow-sm bg-white"
            >
              <img
                src={user.avatar}
                alt=""
                className="w-16 h-16 rounded-full mb-2"
              />
              <h3 className="font-semibold">
                {user.first_name} {user.last_name}
              </h3>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Dashboard;
