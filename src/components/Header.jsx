// src/components/Header.jsx
import { FaUserCircle } from "react-icons/fa";

const Header = ({ title }) => {
  return (
    <header className="flex justify-between items-center px-6 py-4 bg-white shadow-md rounded-b-2xl">
      {/* Title */}
      <h1 className="text-2xl font-bold text-primary transition-colors">
        {title}
      </h1>

      {/* User Icon */}
      <FaUserCircle
        className="text-3xl text-primary-dark cursor-pointer hover:text-primary transition-colors"
      />
    </header>
  );
};

export default Header;
