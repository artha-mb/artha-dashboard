// src/components/Card.jsx
const Card = ({ children, className = "" }) => {
  return (
    <div
      className={`
        bg-white 
        rounded-2xl 
        shadow-md 
        hover:shadow-lg 
        transition-shadow 
        duration-300 
        p-6 
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;
