function UserList({ users, onDelete }) {
import { Link } from "react-router-dom";
    return (
    <div>
        <Link to={`/edit/${user.id}`}>Edit</Link>
      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>

          <button onClick={() => onDelete(user.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default UserList;