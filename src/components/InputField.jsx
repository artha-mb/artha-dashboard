import React from "react";

const InputField = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder = "",
  className = "",
  textarea = false,
  name,
}) => {
  return (
    <div className={`relative w-full mb-6 ${className}`}>
      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder=" "
          rows={4}
          className="peer w-full border border-gray-300 rounded-xl bg-gray-50 px-4 pt-6 pb-2 text-gray-800 placeholder-transparent focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition"
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder=" "
          className="peer w-full border border-gray-300 rounded-xl bg-gray-50 px-4 pt-6 pb-2 text-gray-800 placeholder-transparent focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition"
        />
      )}
      {label && (
        <label
          className="absolute left-4 top-2 text-gray-500 text-sm font-medium transition-all
          peer-placeholder-shown:top-6 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base
          peer-focus:top-2 peer-focus:text-gray-700 peer-focus:text-sm"
        >
          {label}
        </label>
      )}
    </div>
  );
};

export default InputField;
