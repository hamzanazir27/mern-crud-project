import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Create() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState(0);
  const navigate = useNavigate();
  async function handleForm(e) {
    e.preventDefault();
    try {
      await axios
        .post("http://localhost:8000/", { name, email, age })
        .then((output) => console.log(output));
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div>
      <h1>Create</h1>
      <form onSubmit={handleForm}>
        <label>Name</label>
        <input type="text" onChange={(e) => setName(e.target.value)} />
        <label>Email</label>
        <input type="email" onChange={(e) => setEmail(e.target.value)} />
        <label>Age</label>
        <input type="number" onChange={(e) => setAge(e.target.value)} />
        <input type="submit" value="submit" />
      </form>
    </div>
  );
}

export default Create;
