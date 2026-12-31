import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import SearchBar from "./components/SearchBar/SearchBar";
import Modal from "./components/Modal/Modal";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [user, setUser] = useState(null);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const handleRegister = (userData) => setUser(userData);

  return (
    <>
      <Header onOpenModal={openModal} user={user} />
      <Hero>
        <SearchBar />
      </Hero>
      {isModalOpen && <Modal onClose={closeModal} onRegister={handleRegister} />}
    </>
  );
}

export default App;