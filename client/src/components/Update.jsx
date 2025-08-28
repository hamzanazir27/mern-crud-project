import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUser, updateUser } from "../api/userApi";
import "../styles/form.css";

function Update() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await updateUser(id, { name, email, age });
      navigate("/");
    } catch (err) {
      console.log("Update failed", err);
    }
  }

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await getUser(id);
        const u = res.data.data;
        setName(u.name);
        setEmail(u.email);
        setAge(u.age);
      } catch (err) {
        console.log("Fetch failed", err);
      }
    }
    fetchUser();
  }, [id]);

  return (
    <div>
      <h1>Update User</h1>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Age</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input type="submit" value="Update" />
      </form>
    </div>
  );
}

export default Update;
