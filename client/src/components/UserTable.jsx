import { Link } from "react-router-dom";
import "../styles/table.css";

function UserTable({ users, onDelete }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.length > 0 ? (
          users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.age}</td>
              <td>
                <button onClick={() => onDelete(user._id)}>Delete</button>
                <Link to={`/update/${user._id}`} style={{ marginLeft: "10px" }}>
                  Update
                </Link>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4" style={{ textAlign: "center" }}>
              No users found
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default UserTable;
