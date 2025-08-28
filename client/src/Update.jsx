import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function Update() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState(0);
  const { id } = useParams();
  const navigate = useNavigate();
  async function handleForm(e) {
    e.preventDefault();
    await axios
      .patch(`http://localhost:8000/${id}`, { name, email, age })
      .then(navigate("/"))
      .catch((err) => console.log(err));
  }

  const getData = async () => {
    const res = await axios.get(`http://localhost:8000/${id}`);
    setAge(res.data[0].age);
    setEmail(res.data[0].email);
    setName(res.data[0].name);
  };

  useEffect(() => {
    getData();
  }, []);
  return (
    <div>
      <h1>Update</h1>
      <form onSubmit={handleForm}>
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
          onChange={(e) => setAge(+e.target.value)}
        />
        <input type="submit" value="submit" />
      </form>
    </div>
  );
}

export default Update;
