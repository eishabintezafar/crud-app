import { useEffect, useState } from "react";
import { getUser } from "../services/api";
import { useParams } from "react-router-dom";

function UserDetailsPage() {
  const [user, setUser] = useState({});
  const { id } = useParams();

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const data = await getUser(id);
    setUser(data);
  };

  return (
    <div>
      <h1>User Details</h1>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
    </div>
  );
}

export default UserDetailsPage;