import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/api";
import UserList from "../components/UserList";
import { Link } from "react-router-dom";
function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  const handleDelete = async (id) => {
    await deleteUser(id);
    loadUsers();
  };

  return (
    
    <div>
        <Link to="/add">Add User</Link>
      <h1>User List</h1>

      {/* PROP DRILLING */}
      <UserList users={users} onDelete={handleDelete} />
    </div>
  );
}

export default Users;