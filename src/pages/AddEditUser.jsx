import { useState, useEffect } from "react";
import { addUser, getUser, updateUser } from "../services/api";
import { useNavigate, useParams } from "react-router-dom";
import UserForm from "../components/UserForm";

function AddEditUser() {
  const [user, setUser] = useState({ name: "", email: "" });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) loadUser();
  }, []);

  const loadUser = async () => {
    const data = await getUser(id);
    setUser(data);
  };

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (id) {
      await updateUser(id, user);
    } else {
      await addUser(user);
    }

    navigate("/");
  };

  return (
    <div>
      <h1>{id ? "Edit User" : "Add User"}</h1>

      {/* REUSABLE COMPONENT */}
      <UserForm
        user={user}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default AddEditUser;