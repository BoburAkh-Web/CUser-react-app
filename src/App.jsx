import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";
import UserList from "./components/userList/UserList";
import NewUserForm from "./components/newUser/NewUserForm";
import { useState } from "react";
import "./App.css";
function App() {
  const [showModal, setShowModal] = useState(false);
  const [users, setUsers] = useState([]);

  const deleteUser = (id) => {
    const filteredUser = users.filter((user) => {
      return user.id != id;
    });
    setUsers(filteredUser);
  };

  const closeModal = (e) => {
    if (e.target.className === "overlay") {
      setShowModal(false);
    }
    if (e.key === "Escape") {
      setShowModal(false);
    }
  };

  const addUser = (user) => {
    setUsers((prev) => {
      return [...prev, user];
    });
    setShowModal(false);
  };
  return (
    <div className="App" onClick={closeModal} onKeyDown={closeModal}>
      <Navbar usersLength={users.length} />
      <main>
        <div className="no-users">
          {users.length === 0 && <h1>no users</h1>}
        </div>
        <UserList users={users} deleteUser={deleteUser} />
      </main>
      {showModal && <NewUserForm addUser={addUser} />}
      <button className="create-user" onClick={() => setShowModal(true)}>
        Create User
      </button>
      <Footer />
    </div>
  );
}

export default App;
