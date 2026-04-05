import { BrowserRouter, Routes, Route } from "react-router-dom";
import Users from "./pages/Users";
import AddEditUser from "./pages/AddEditUser";
import UserDetailsPage from "./pages/UserDetailsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Users />} />
        <Route path="/add" element={<AddEditUser />} />
        <Route path="/edit/:id" element={<AddEditUser />} />
        <Route path="/user/:id" element={<UserDetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;