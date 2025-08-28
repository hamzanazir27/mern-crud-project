import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUsers, deleteUser } from "../api/userApi";
import UserTable from "./UserTable";

function Home() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  async function loadUsers() {
    try {
      const res = await getUsers();
      setUsers(res.data.data);
    } catch (err) {
      setError("Failed to load users");
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleDelete(id) {
    try {
      await deleteUser(id);
      loadUsers();
    } catch (err) {
      setError("Failed to delete user");
    }
  }

  return (
    <div>
      <h1>Home - CRUD Operation</h1>
      <Link to="/create">Create</Link>
      {error && <p>{error}</p>}
      <UserTable users={users} onDelete={handleDelete} />
    </div>
  );
}

export default Home;
